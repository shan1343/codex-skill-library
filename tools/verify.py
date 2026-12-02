"""Offline privacy, structural, provenance and local-link checks. Python 3.10+."""
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]


class Links(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.links = []
        self.ids = set()
        self.feed(text)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get('id'):
            self.ids.add(a['id'])
        if tag == 'a' and a.get('href'):
            self.links.append(a['href'])


def datasets(text):
    start = text.index('const EMBED=') + len('const EMBED=')
    docs, end = json.JSONDecoder().raw_decode(text[start:])
    return {'main': text[:start - len('const EMBED=')] + text[start + end:], **docs}


def data(text):
    start = text.index('const DATA=') + len('const DATA=')
    return json.JSONDecoder().raw_decode(text[start:])[0]


def main():
    files = [p for p in ROOT.rglob('*') if p.is_file() and not any(x in p.relative_to(ROOT).parts for x in ('.git', '.local', 'node_modules', '__pycache__', '.venv'))]
    for p in files:
        if p.suffix.lower() in ('.png', '.gif', '.jpg', '.jpeg', '.webp'):
            continue
        text = p.read_text(encoding='utf-8')
        if p.suffix in ('.py', '.cjs'):
            # Scanner/importer code contains generic patterns; user-specific concrete paths are still forbidden.
            assert not re.search(r'(?i)[A-Z]:[\\/]+Users[\\/]+[A-Za-z0-9_-]+[\\/]', text), p
        else:
            assert not re.search(r'(?i)file:/|[A-Z]:[\\/]+Users[\\/]|/home/[a-z0-9_-]+/|/Users/[a-z0-9_-]+/', text), p
        assert not re.search(r'gh[pousr]_[A-Za-z0-9]{30,}|sk-(?:proj-)?[A-Za-z0-9_-]{30,}', text), p
        assert not re.search(r'[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}', text), p
        assert p.name not in ('auth.json', 'credentials.json', '.env'), p
    docs = datasets((ROOT / 'index.html').read_text(encoding='utf-8'))
    expected = json.loads((ROOT / 'evidence/call-baseline.json').read_text(encoding='utf-8'))
    count = 0
    checked_links = 0
    parsed_targets = {}
    embedded_ids = {name: Links(text).ids for name, text in docs.items()}
    for kind, text in docs.items():
        calls = data(text)['copies']
        assert calls == expected[kind], ('copy payload changes', kind)
        assert all(x.startswith('$') for x in calls.values())
        count += len(calls)
        doc = Links(text)
        for link in doc.links:
            u = urlsplit(link)
            if u.scheme in ('https', 'http', 'mailto'):
                continue
            assert not u.scheme, ('unexpected scheme', link)
            if not u.path:
                # Application routes are checked through the browser.
                continue
            target = (ROOT / unquote(u.path)).resolve()
            assert target.is_relative_to(ROOT) and target.is_file(), ('broken local link', kind, link)
            if u.fragment and target.suffix == '.html':
                fragment = unquote(u.fragment)
                if target.name == 'index.html' and fragment.startswith(('catalog', 'reference')):
                    if fragment.startswith(('catalog--', 'reference--')):
                        kind_name, target_id = fragment.split('--', 1)
                        assert target_id in embedded_ids[kind_name], link
                else:
                    if target not in parsed_targets:
                        parsed_targets[target] = Links(target.read_text(encoding='utf-8')).ids
                    assert fragment in parsed_targets[target], link
            checked_links += 1
    assert count == 524, count
    assert len(re.findall(r'\bdata-row\b(?=[\s>])', docs['catalog'])) == 394
    sources = json.loads((ROOT / 'evidence/sources.json').read_text(encoding='utf-8'))
    assert len({x['id'] for x in sources}) == len(sources)
    assert all(not x.get('url') or x['url'].startswith('https://github.com/') for x in sources)
    print(json.dumps({'result': 'PASS', 'calls': count, 'catalog_records': 394, 'local_links_checked': checked_links, 'source_records': len(sources), 'native_ubuntu_runtime': 'NOT_RUN'}, indent=2))


if __name__ == '__main__':
    main()
