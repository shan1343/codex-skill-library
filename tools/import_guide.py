"""Import an explicitly supplied device guide without publishing its device paths.

Run outside normal reading. Only sanitized output is written to the destination.
No installed skills, settings, credentials or raw logs are copied.
"""
import argparse
import hashlib
import html
import json
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit, parse_qs

ROOT = Path(__file__).resolve().parents[1]
SOURCES = []
SOURCE_KEYS = {}
CORE = {
    'mattpocock': ('Matt Pocock', 'https://github.com/mattpocock/skills', '5beb35b040e3de97e54fa9e386d7e42d15c295c2', ''),
    'agent-skills': ('Addy Agent Skills', 'https://github.com/addyosmani/agent-skills', 'aeac41d4d005999432bb7312f7ff06383a91d59d', ''),
    'cursor-plugins': ('pstack', 'https://github.com/cursor/plugins', 'a66a8931c2dd71f1ed6abf6a52b1898a9f389ae4', 'pstack/'),
}


def source_ref(raw):
    key = unquote(html.unescape(raw)).replace('\\', '/')
    if key in SOURCE_KEYS:
        return SOURCE_KEYS[key]
    sid = 'source-' + str(len(SOURCES) + 1)
    record = {'id': sid, 'label': '기기별 자료', 'version': None, 'url': None,
              'status': '공개 원본 미확인. 기기의 스킬 목록과 원본을 직접 확인하세요.'}
    if key.lower().endswith('result.md') or 'verification' in key.lower():
        return 'docs/verification.html'
    for vendor, (name, repo, revision, prefix) in CORE.items():
        match = re.search('/plugins/cache/' + vendor + r'/[^/]+/([^/]+)/(.*)', key)
        if match:
            version, relative = match.groups()
            record.update(label=name + ' · ' + relative, version=version,
                          url=repo + '/blob/' + revision + '/' + prefix + relative,
                          revision=revision, status='고정 원본 리비전. 설치 호스트에서의 현재 노출 여부는 별도.')
            break
    else:
        if 'ui-ux-pro-max' in key:
            record.update(label='UI/UX Pro Max', revision='04cfb449bd8494811ad63e94172a308fa25a551a',
                          url='https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/04cfb449bd8494811ad63e94172a308fa25a551a', status='설치 원본 SHA 확인')
        elif '/impeccable/' in key:
            record.update(label='Impeccable', version='4.7.0', revision='5b8c8e56bf3b0d22635f97f41d3777cb5acb9ad5',
                          url='https://github.com/pbakaus/impeccable/tree/5b8c8e56bf3b0d22635f97f41d3777cb5acb9ad5', status='설치 원본 SHA 확인')
        elif '/gstack/' in key or '/gstack-' in key or '/upstream-reference/gstack/' in key:
            record.update(label='gstack · ' + key.split('/')[-2], version='1.91.15.0',
                          revision='74512c20a7aca72e722d46bcc6b3954c1677d9ee',
                          url='https://github.com/garrytan/gstack/tree/74512c20a7aca72e722d46bcc6b3954c1677d9ee', status='팩의 고정 원본. 로컬 생성/수정본과 개별 파일 동일성은 미확인.')
        elif '/superpowers/' in key:
            record.update(label='Superpowers · ' + key.split('/')[-2], version='6.4.2',
                          url='https://github.com/obra/superpowers', status='호스트 배포 버전만 확인. 공개 upstream과 설치 파일의 동일 SHA는 미확인.')
        elif '/llm-wiki/' in key:
            record.update(label='LLM Wiki', version='0.25.1', url='https://github.com/nvk/llm-wiki', status='호스트 배포 버전. 개인 수정본과 upstream 동일성 미확인.')
        elif '/upstream-reference/pstack/' in key:
            record.update(label='pstack 원본 참고', url='https://github.com/cursor/plugins/tree/a66a8931c2dd71f1ed6abf6a52b1898a9f389ae4/pstack', status='고정 공개 원본')
        else:
            match = re.search(r'/plugins/cache/[^/]+/([^/]+)/([^/]+)/', key)
            if match:
                record.update(label=match[1] + ' · ' + key.split('/')[-2], version=match[2],
                              status='호스트 배포본. 공개 파일 주소 미확인; 기기별 목록에서 원본을 확인하세요.')
            elif '/skills/' in key:
                record['label'] = key.split('/skills/', 1)[1].removesuffix('/SKILL.md')
                record['status'] = '개인·별도 설치 스킬. 본문과 기기 경로는 배포하지 않음. 공개 출처 미확인.'
    SOURCES.append(record)
    SOURCE_KEYS[key] = 'docs/sources.html#' + sid
    return SOURCE_KEYS[key]


def clean_text(s):
    # Parse JSON first, so escaped slashes and nested embedded documents are handled too.
    if 'const EMBED=' in s:
        start = s.index('const EMBED=') + len('const EMBED=')
        docs, end = json.JSONDecoder().raw_decode(s[start:])
        docs = {k: clean_text(v) for k, v in docs.items()}
        s = s[:start] + json.dumps(docs, ensure_ascii=False).replace('<', '\\u003c') + s[start + end:]
        # The serialized embedded strings are already sanitized; remaining passes are idempotent.
    # Keep the Korean library explanations; do not redistribute installed source excerpts.
    s = re.sub(r'<pre class="source-text">.*?</pre>', '<p class="source-text">설치 원문 발췌는 배포하지 않습니다. 위 원본 링크에서 출처·버전과 공개 원본을 확인하세요.</p>', s, flags=re.S)
    s = s.replace('원본 확인 항목 발췌', '원본 확인 안내')
    s = s.replace('Codex_스킬_사용지도.html', 'index.html')
    def portable_link(match):
        value = html.unescape(match[1])
        u = urlsplit(value)
        if u.path == '팩별_상세지도.html':
            value = 'index.html#reference' + ('--' + u.fragment if u.fragment else '')
        elif u.path == '전체_스킬_찾아보기.html':
            query = parse_qs(u.query)
            suffix = '--' + u.fragment if u.fragment else '-pack--' + query['pack'][0] if query.get('pack') else ''
            value = 'index.html#catalog' + suffix
        return 'href="' + html.escape(value, quote=True) + '"'
    s = re.sub(r'href="([^"]*)"', portable_link, s)
    def source_tab(match):
        attrs = re.sub(r'\s+(?:target|rel)="[^"]*"', '', match[1])
        return '<a' + attrs + ' target="_blank" rel="noopener noreferrer">'
    s = re.sub(r'file://[^\s<>"\)\]\r\n]+', lambda m: source_ref(m[0]), s)
    s = re.sub(r'<a\b([^>]*href="docs/(?:sources|verification)\.html[^"]*"[^>]*)>', source_tab, s)
    # Unescaped device paths in visible prose (encoded file URLs were handled above).
    s = re.sub(r'[A-Za-z]:[\\/]+Users[\\/]+[^<>"\r\n`|]+', '기기별 경로 생략', s)
    s = s.replace('설치 원본</a>', '원본·버전</a>')
    s = s.replace('훅과 계정 설정은 변경하지 않았습니다.', '이 항목의 기록은 도구 실행 범위만 뜻합니다. 계정 설정 보존 검사는 검증 문서를 확인하세요.')
    return s


def write_sources():
    (ROOT / 'evidence/sources.json').write_text(json.dumps(SOURCES, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    rows = []
    for x in SOURCES:
        link = '<a href="' + html.escape(x['url'], quote=True) + '">공개 원본</a>' if x.get('url') else '공개 링크 없음'
        rows.append('<section id="' + x['id'] + '"><h2>' + html.escape(x['label']) + '</h2><p>기록 버전: ' + html.escape(x.get('version') or '미확인') + '</p><p>' + html.escape(x['status']) + '</p>' + link + '</section>')
    page = '<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>원본 출처·버전</title><style>body{max-width:900px;margin:32px auto;padding:16px;font:16px/1.8 system-ui}section{border-top:1px solid #ccc;padding:16px 0;overflow-wrap:anywhere}a{color:#175c43}</style><a href="../index.html">라이브러리</a><h1>원본 출처·버전</h1><p>2026-10-22~23 조사 기록입니다. 원본 스킬을 재배포하지 않으며 현재 설치·최신 버전 보장을 뜻하지 않습니다. 공개 파일 주소가 확인되지 않으면 이를 명시합니다.</p>' + ''.join(rows) + '</html>'
    (ROOT / 'docs/sources.html').write_text(page, encoding='utf-8')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('html', type=Path)
    parser.add_argument('markdown', type=Path)
    args = parser.parse_args()
    original = args.html.read_text(encoding='utf-8')
    clean = clean_text(original)
    banner = '<aside style="padding:12px 20px;background:#eef3ef;color:#163c2b;font:14px/1.7 system-ui">이식용 문서 · 2026-10-22~23 Windows 조사 스냅샷. 자동·수동·비활성 상태는 조사 당시 정책이며 현재 기기의 설치·실행 상태가 아닙니다. <a href="docs/verification.html">검증 범위·한계</a></aside>'
    clean = re.sub(r'(<body[^>]*>)', lambda m: m[1] + banner, clean, count=1)
    (ROOT / 'index.html').write_text(clean, encoding='utf-8')
    md = clean_text(args.markdown.read_text(encoding='utf-8'))
    # Markdown is under docs/, so its source references are relative to that directory.
    md = md.replace('](docs/sources.html', '](sources.html').replace('](docs/verification.html', '](verification.html')
    (ROOT / 'docs/library.md').write_text('> 이식용 문서: 조사 당시 상태이며 현재 기기의 실행 보장이 아닙니다.\n\n' + md, encoding='utf-8')
    write_sources()
    print('Imported sanitized guide; source records:', len(SOURCES))


if __name__ == '__main__':
    main()
