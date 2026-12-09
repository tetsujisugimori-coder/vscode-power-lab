"""Exercise offline and HTTP portal entry points with Playwright."""

import argparse
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import json
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
PORTAL = ROOT / "portal"


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def assert_no_page_overflow(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")


def exercise(browser, engine, url, output):
    cases = []
    for name, width, height in (("pc", 1440, 1000), ("mobile", 390, 844)):
        context = browser.new_context(viewport={"width": width, "height": height}, color_scheme="light")
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        seen = []
        page.on("request", lambda request: seen.append(request.url))
        page.goto(url)
        expect(page.get_by_role("heading", level=1)).to_be_visible()
        expect(page.locator("#result-count")).to_have_text("10 件")
        assert_no_page_overflow(page)
        if output:
            page.screenshot(path=output / f"{engine}-{name}.png")
        cases.append(f"{name}: landing, responsive width, initial results")

        page.get_by_role("searchbox").fill("ｗｏｒｋｔｒｅｅ")
        expect(page.get_by_text("2つのworktreeでAI担当を分ける")).to_be_visible()
        page.get_by_label("検証状態").select_option("pending")
        expect(page.locator("#result-count")).to_have_text("0 件")
        page.get_by_role("searchbox").fill("VPL-008")
        expect(page.get_by_text("承認・停止・再開を実機で観測")).to_be_visible()
        expect(page.locator("#result-count")).to_have_text("1 件")
        page.get_by_text("手順・結果・参照").click()
        expect(page.get_by_text("ギャラリアの版は未観測")).to_be_visible()
        cases.append(f"{name}: normalization, combined search and status, detail scope")

        page.get_by_role("button", name="ダーク表示").click()
        expect(page.locator("html")).to_have_attribute("data-theme", "dark")
        page.get_by_role("button", name="ライト表示").click()
        expect(page.locator("html")).to_have_attribute("data-theme", "light")
        cases.append(f"{name}: theme control")

        page.get_by_role("link", name="差分を確認して統合").press("Enter")
        expect(page.get_by_role("heading", name="模擬展示", exact=True)).to_be_focused()
        page.get_by_role("button", name="同じフォルダー").click()
        expect(page.get_by_text("同じ作業ファイルを参照するためBにも差分が見えます。", exact=False)).to_be_visible()
        page.get_by_role("button", name="競合を発生").click()
        expect(page.get_by_text("Gitが統合を停止しました。", exact=False)).to_be_visible()
        page.get_by_role("button", name="開始", exact=True).click()
        expect(page.get_by_role("button", name="承認", exact=True)).to_be_focused()
        page.get_by_role("button", name="拒否", exact=True).press("Enter")
        expect(page.get_by_role("button", name="再開", exact=True)).to_be_focused()
        page.get_by_role("button", name="再開", exact=True).press("Enter")
        page.get_by_role("button", name="承認", exact=True).press("Enter")
        page.get_by_role("button", name="停止", exact=True).press("Enter")
        expect(page.get_by_text("停止。作業領域の差分を確認してください。")).to_be_visible()
        cases.append(f"{name}: keyboard navigation, workspace, conflict and session transitions")

        page.evaluate("location.hash = 'comparison'")
        expect(page.get_by_role("table")).to_have_count(2)
        expect(page.get_by_role("link", name="Gemini CLI")).to_be_visible()
        assert_no_page_overflow(page)
        page.evaluate("location.hash = 'education'")
        expect(page.locator("#result-count")).to_have_text("15 件")
        page.evaluate("location.hash = 'projects'")
        expect(page.get_by_role("heading", name="Hachibei-Lab")).to_be_visible()
        expect(page.get_by_role("heading", name="Codex Cloud Lab")).to_be_visible()
        assert page.get_by_role("link", name="Codex Cloud Lab").count() == 0
        cases.append(f"{name}: comparison tables, education, projects and private URL exclusion")

        page.evaluate("location.hash = 'cli'")
        page.get_by_role("searchbox").fill("VPL-005")
        page.get_by_text("手順・結果・参照").click()
        page.get_by_role("button", name="コピー").click()
        expect(page.get_by_text("コピーしました", exact=True).or_(
            page.get_by_text("コマンドを選択しました。", exact=False))).to_be_visible()
        assert not errors, errors
        assert all(item.startswith(url.rsplit("/", 1)[0] + "/") for item in seen), seen
        cases.append(f"{name}: copy or selection fallback, no external requests, no page errors")
        context.close()

    page = browser.new_page()
    page.goto((PORTAL / "index.html").as_uri())
    expect(page.get_by_role("searchbox")).to_be_visible()
    expect(page.locator("#result-count")).to_have_text("10 件")
    page.get_by_role("searchbox").fill("VPL-004")
    expect(page.locator("#result-count")).to_have_text("1 件")
    page.close()
    return [*cases, "direct file:// entry and search"]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--engine", choices=["chromium", "webkit"], required=True)
    parser.add_argument("--executable")
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    if args.output:
        args.output.mkdir(parents=True, exist_ok=True)
    handler = partial(QuietHandler, directory=PORTAL)
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            with sync_playwright() as playwright:
                launcher = getattr(playwright, args.engine)
                kwargs = {"executable_path": args.executable} if args.executable else {}
                with launcher.launch(**kwargs) as browser:
                    cases = exercise(browser, args.engine, f"http://127.0.0.1:{server.server_port}/index.html", args.output)
                    print(json.dumps({"engine": args.engine, "version": browser.version, "cases": cases}))
        finally:
            server.shutdown()
            thread.join()


if __name__ == "__main__":
    main()
