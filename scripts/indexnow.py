"""Сообщаем IndexNow об изменениях sitemap после публикации на GitHub Pages."""

import json
from pathlib import Path
import re
import sys
import time
from urllib.request import Request, urlopen
from xml.etree import ElementTree

HOST = "xn--62-6kceem3eacgpr.xn--p1ai"
SITE = f"https://{HOST}/"
PUBLIC = Path(".output/public")


def sitemap(xml):
    pages = {}
    for item in ElementTree.fromstring(xml).findall("{*}url"):
        url = item.findtext("{*}loc", "").strip()
        if not url.startswith(SITE):
            raise ValueError("В sitemap отсутствует адрес или указан другой домен")
        pages[url] = item.findtext("{*}lastmod")
    if not pages:
        raise ValueError("Пустая карта сайта")
    return pages


def changed_urls(before, after):
    # lastmod в nuxt.config.ts берётся из истории файлов каждой страницы.
    added_or_removed = before.keys() ^ after.keys()
    updated = {url for url in before.keys() & after.keys() if before[url] != after[url]}
    return sorted(added_or_removed | updated)


def wait_for_pages(current):
    # GitHub Pages публикует ветку асинхронно. Обходим старую копию в CDN.
    deadline = time.monotonic() + 360
    while time.monotonic() < deadline:
        try:
            with urlopen(f"{SITE}sitemap.xml?deploy={time.time_ns()}", timeout=12) as response:
                if response.read() == current:
                    return
        except OSError as error:
            print(f"Проверка публикации: {error}")
        time.sleep(10)
    raise TimeoutError("Новая карта сайта ещё не опубликована. Адреса не отправлены.")


def submit(urls):
    keys = [
        p.stem for p in PUBLIC.glob("*.txt")
        if re.fullmatch(r"[a-zA-Z0-9-]{8,128}", p.stem) and p.read_text().strip() == p.stem
    ]
    if len(keys) != 1:
        raise ValueError("Нужен один файл подтверждения IndexNow в корне сайта")
    key = keys[0]
    location = f"{SITE}{key}.txt"
    with urlopen(location, timeout=15) as response:
        if response.read().strip() != key.encode():
            raise ValueError("Файл подтверждения на сайте не совпадает с ключом IndexNow")
    request = Request(
        "https://api.indexnow.org/indexnow",
        data=json.dumps(dict(host=HOST, key=key, keyLocation=location, urlList=urls)).encode(),
        headers={"Content-Type": "application/json; charset=utf-8"},
    )
    with urlopen(request, timeout=30) as response:
        if response.status not in (200, 202):
            raise RuntimeError(f"IndexNow HTTP {response.status}")
        print(f"IndexNow HTTP {response.status}, URL: {len(urls)}", *urls, sep="\n")


def main(previous):
    current = (PUBLIC / "sitemap.xml").read_bytes()
    urls = changed_urls(sitemap(previous.read_bytes()), sitemap(current))
    if not urls:
        print("Изменений в sitemap нет, отправка не требуется.")
        return
    wait_for_pages(current)
    submit(urls)


if __name__ == "__main__":
    main(Path(sys.argv[1]))
