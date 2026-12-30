"""공통 머리말(내비게이션)과 꼬리말을 모든 페이지의 원본 HTML에 써 넣는다.

메뉴를 바꾸거나 페이지를 추가한 뒤 저장소 루트에서 실행: python tools/sync_layout.py
각 페이지는 <body data-root="../" data-page="tax"> 처럼 루트 경로와 자기 이름을 적는다.
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

LINKS = [
    ("home", "index.html", "홈"),
    ("accounting", "services/accounting.html", "회계"),
    ("tax", "services/tax.html", "세무"),
    ("management", "services/management.html", "경영"),
    ("rehab", "services/rehabilitation.html", "회생"),
    ("posts", "posts/index.html", "인사이트"),
    ("about", "pages/about.html", "소개"),
]

# 글 slug: 상단 메뉴에서 활성화할 영역
TOPIC_OF = {
    "accounting-closing": "accounting",
    "management-decision": "management",
    "rehab-going-concern": "rehab",
    **dict.fromkeys(
        ["tax-structure", "redevelopment-cashflow", "income-tax-guide", "vat-guide",
         "tax-calendar", "expense-evidence", "tax-saving-guide", "business-account",
         "simplified-vs-general", "compliance-confirmation", "incorporation",
         "year-end-tax-2026-deadline", "year-end-tax-2026-changes",
         "year-end-tax-2026-family", "year-end-tax-2026-housing",
         "year-end-tax-2026-schedule"], "tax"),
}


def header(root, page):
    active = TOPIC_OF.get(page, page)
    nav = "".join(
        f'<a href="{root}{href}"{" aria-current=\"page\"" if key == active else ""}>{label}</a>'
        for key, href, label in LINKS)
    return (
        '<!-- layout:header --><div><header class="site"><div class="wrap">'
        f'<a class="brand" href="{root}index.html"><span class="brand-mark">Gwak<em>tax</em></span>'
        '<span class="brand-ko">곽송 공인회계사</span></a>'
        f'<nav class="main" aria-label="주 메뉴">{nav}'
        f'<a class="nav-cta" href="{root}pages/contact.html">상담 문의</a></nav>'
        '</div></header></div><!-- /layout:header -->')


def footer(root):
    return f'''<!-- layout:footer --><footer class="site"><div class="wrap">
<div class="footer-brand-col"><p class="footer-brand">Gwak<em>tax</em></p><p class="footer-tag">곽송 공인회계사의 경영 저널 — 회계 · 세무 · 경영 · 회생</p><p>숫자를 기록에서 멈추지 않고, 사업의 결정으로 잇습니다.</p><p>곽송 공인회계사 · 회계법인 성지 품질관리실장</p></div>
<div><h4>영역</h4><div class="footer-links"><a href="{root}services/accounting.html">회계 · K-GAAP · IFRS · 감사</a><a href="{root}services/tax.html">세무 · 법인 · 개인 · 상증 · 양도</a><a href="{root}services/management.html">경영 · 가치평가 · 의사결정</a><a href="{root}services/rehabilitation.html">회생 · 구조조정 · 청산</a><a href="{root}services/redevelopment.html">도시정비 · 재개발 · 재건축</a><a href="{root}services/esg.html">ESG · 기후공시 · 검증</a><a href="{root}posts/index.html">인사이트</a></div></div>
<div><h4>안내</h4><div class="footer-links"><a href="{root}pages/about.html">곽송 공인회계사 소개</a><a href="{root}pages/contact.html">자문 · 상담 문의</a><a href="{root}pages/privacy.html">개인정보처리방침</a><a href="http://www.sungjeeacc.com/" rel="noopener">회계법인 성지</a></div></div>
<p class="footer-copyright">© 2026 Gwaktax · 곽송 공인회계사. 이 사이트의 글과 안내는 일반적인 참고용 정보이며, 개별 사안에 대한 회계·세무·법률 자문이 아닙니다. 감사·신고 등 공식 업무와 정식 자문은 회계법인 성지를 통해 제공됩니다. 구체적인 판단은 관련 법령과 사실관계를 확인해 상담에서 정합니다.</p>
</div></footer><!-- /layout:footer -->'''


def sync(path):
    old = path.read_bytes().decode("utf-8")
    html = re.sub(r"<!-- layout:(header|footer) -->.*?<!-- /layout:\1 -->", "", old, flags=re.S)
    body = re.search(r'<body data-root="([^"]*)" data-page="([^"]*)">', html)
    if not body or html.count("</main>") != 1:
        raise SystemExit(f"{path}: body 속성 또는 </main>을 확인하세요")
    root, page = body.groups()
    html = html.replace(body[0], body[0] + header(root, page))
    html = html.replace("</main>", "</main>" + footer(root))
    if html != old:
        path.write_bytes(html.encode("utf-8"))
        print("updated", path.relative_to(ROOT))


if __name__ == "__main__":
    for folder in (".", "services", "posts", "pages"):
        for file in sorted((ROOT / folder).glob("*.html")):
            sync(file)
