/*
 * tools/check_dist.js — 전달본 클릭 확인 (빌드 후 실행)
 *
 *   node tools/check_dist.js                         # dist/에서 가장 최근 im-card-prototype_*.html
 *   node tools/check_dist.js dist/im-card-prototype_1208.html --shots docs/screens/share
 *
 * 하는 일
 *   - 파일을 file://로 열어 고객 3명 × 화면 5개(홈·상품, 홈 → 내 카드, 상품 → 추천, 홈 → 연말정산), 각 화면의 ⓘ 바텀시트,
 *     목록 → 상세, 비활성 메뉴 토스트, 추천 "다른 카드도 보기", 결제 전 비교(숨은 화면) → 옮기기,
 *     연말정산 슬라이더, 계산 기준 시트를 차례로 누른다. (5단계 앱 틀: 하단 탭 홈·상품·혜택·전체)
 *   - 콘솔 오류·경고, 페이지 오류, 파일 자신 밖으로 나가는 요청, 화면에 남은 {이름}·NaN·undefined, "목업" 표시를 센다.
 *   - --shots 폴더를 주면 휴대폰 너비 360px·390px에서 첫 화면 스크린샷을 남기고, 가로로 넘치는 글자가 있는지 본다.
 *   - 하나라도 있으면 종료 코드 1.
 *
 * 필요한 것: Playwright(require('playwright'))가 이미 있는 환경. 이 저장소는 npm을 쓰지 않으므로 설치하지 않는다
 * (Claude 클라우드 세션에는 미리 설치되어 있음). 없으면 이 확인만 건너뛰고 브라우저로 직접 눌러 본다.
 */
"use strict";
const fs = require("fs");
const path = require("path");

let chromium;
try {
  chromium = require("playwright").chromium;
} catch (e) {
  console.log("[건너뜀] Playwright가 없어 클릭 확인을 할 수 없습니다. dist 파일을 브라우저로 직접 열어 확인하세요.");
  process.exit(0);
}

const ROOT = path.resolve(__dirname, "..");
const args = process.argv.slice(2);
const shotsIdx = args.indexOf("--shots");
const shotsDir = shotsIdx >= 0 ? path.resolve(ROOT, args[shotsIdx + 1]) : null;
let file = args.filter((a, i) => !a.startsWith("--") && i !== shotsIdx + 1 || (shotsIdx < 0 && !a.startsWith("--")))[0];
if (!file) {
  const dist = path.join(ROOT, "dist");
  const list = fs.readdirSync(dist).filter((f) => /^im-card-prototype_\d{4}\.html$/.test(f))
    .map((f) => ({ f, t: fs.statSync(path.join(dist, f)).mtimeMs })).sort((a, b) => b.t - a.t);
  if (!list.length) { console.log("dist에 전달본이 없습니다. python tools/build.py 먼저"); process.exit(1); }
  file = path.join(dist, list[0].f);
}
file = path.resolve(ROOT, file);
const url = "file://" + file;

(async () => {
  const browser = await chromium.launch();
  const errs = [], reqs = [];
  let clicks = 0;

  async function newPage(width, scale) {
    const pg = await browser.newPage({ viewport: { width, height: 844 }, deviceScaleFactor: scale || 1 });
    pg.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") errs.push(m.type() + ": " + m.text()); });
    pg.on("pageerror", (e) => errs.push("pageerror: " + e));
    pg.on("request", (r) => reqs.push(r.url()));
    return pg;
  }

  // ---------------------------------------------------------------- 클릭 확인
  const pg = await newPage(390);
  const click = async (sel) => { try { await pg.click(sel, { timeout: 8000 }); } catch (e) { await pg.screenshot({ path: "/tmp/cd_fail.png" }); throw e; } clicks++; await pg.waitForTimeout(120); };
  const check = async (label) => { if (process.env.DBG) console.log("check", label);
    const t = await pg.innerText("#phone");
    const bad = t.match(/\{\w+\}|NaN|undefined/g);
    if (bad) errs.push("표시 이상 [" + label + "]: " + bad.join(","));
    if (await pg.isVisible("#mock")) errs.push("목업 표시 [" + label + "]");
    // 12-14 피드백: 화면에 시연·가상 데이터·가정 표시를 남기지 않음 ("시연 고객"·"시연 · 이름" 전환 버튼·고르기 시트만 예외, 12-16 피그마 P)
    const demo = t.replace(/시연( 고객| · [가-힣]+)/g, "").match(/시연|가상 데이터|가정 바꾸기|가정 비중|가정 [\d,]+원 포함|타사/g);
    if (demo) errs.push("시연·가정 표시 [" + label + "]: " + demo.join(","));
  };
  // 시연 고객 메뉴는 홈·상품 머리에만 있다: 하단 탭이 보이면 홈으로
  const toHub = async () => { if (await pg.isVisible('nav.tabs button[data-tab="home"]')) await click('nav.tabs button[data-tab="home"]'); else if (await pg.$('.appbar button[data-tab="home"]')) await click('.appbar button[data-tab="home"]'); }; // 상단 바 홈 아이콘도 (12-16)
  // 12-14 피드백: "내게 맞는 혜택 찾기" 로딩 화면이 닫힐 때까지, 연말정산 첫 진입 정보 제공 동의(필수만 체크 → 불러오기)
  const waitLoading = async () => {
    if (!(await pg.isVisible("#loading.open"))) { errs.push("로딩 화면이 안 뜸"); return; }
    await pg.waitForSelector("#loading.open", { state: "hidden", timeout: 8000 });
    await pg.waitForTimeout(200);
  };
  const acceptConsent = async () => {
    if (!(await pg.$('button[data-consent="nts"]'))) { errs.push("연말정산 첫 진입에 정보 제공 동의 화면이 없음"); return; }
    await check("정보 제공 동의");
    if (!(await pg.$eval('button[data-s3="income"]', (el) => el.disabled))) errs.push("필수 동의 전에는 불러오기 버튼이 꺼져 있어야 함");
    await click('button[data-consent="nts"]'); await click('button[data-s3="income"]');
    // 피그마 B1-1 소득 유형 (12-16): 근로 + 사업소득 안내, 사업소득자 안내 → 다시 고르기, 근로소득자로 다음
    if (!(await pg.$('button[data-itype="wage"]'))) { errs.push("동의 뒤 소득 유형 화면이 없음"); return; }
    await check("소득 유형");
    await click('button[data-itype="both"]');
    if (!(await pg.$(".b1-info"))) errs.push("근로 + 사업소득 안내가 없음");
    await click('#main button.b1-row[data-s3="bizalert"]'); await check("근로+사업 → 사업 알림"); await click("button[data-back]"); // UI팀 12-16 (16)
    if (!(await pg.$('button[data-itype="wage"]'))) errs.push("사업 알림 → 뒤로 = 소득 유형");
    await click('button[data-itype="biz"]'); await check("사업소득자 안내");
    // 피그마 12-16 B-2: 5월 알림 설정 → 토글 → 저장(켜 둔 알림) → 사업자 상품 → 시트 3개 → 뒤로 뒤로
    await click('button[data-s3="bizalert"]'); await check("사업 알림 설정");
    await click('button[data-bizalert="loan"]');
    if (!(await pg.$('button[data-bizalert="loan"].on'))) errs.push("사업 알림 토글이 켜지지 않음");
    await click('button[data-s3="bizdone"]'); await check("사업 알림 완료");
    if ((await pg.$$("#main .apply-kv .kv")).length !== 3) errs.push("켜 둔 알림 3개가 보여야 함");
    await click('button[data-s3="bizprod"]'); await check("사업자 상품");
    for (const k of ["soho", "bank", "loan"]) { await click('button[data-sheet="biz_' + k + '"]'); await check("사업자 상품 시트 " + k); if (k === "soho") { await click('#sheet button[data-sheet="apply"]'); await check("소호 카드 신청 시트"); } await closeSheet(); }
    await click('button[data-back]');
    if (!(await pg.$('button[data-s3="bizalert"]'))) errs.push("사업 상품 → 뒤로 → 사업소득자 안내로 돌아와야 함");
    await click('button[data-back]');
    await click('button[data-itype="wage"]'); await click("button[data-s3done]"); await waitLoading(); // B1-3 AI 분석 중 (12-16)
  };
  const closeSheet = async () => { await pg.click("#sheetBg", { position: { x: 10, y: 10 } }); await pg.waitForTimeout(300); };

  await pg.goto(url);
  // 첫 접속: 0 서비스 소개 → 카드 연결하기 → 시연 고객 고르기 → P1 시작 → 홈 (피그마 12-16 P)
  await check("0 서비스 소개"); await click('button[data-intro="connect"]'); await click('button[data-intro="pick"]');
  await click('#sheet button[data-pid="p1"]'); await check("P1 시작"); await click('button[data-pstart]');
  for (const pid of ["p1", "p2", "p3", "p4", "p5", "p6", "p7"]) {
    await toHub(); await click("button[data-menu]");
    await click('#sheet button[data-pid="' + pid + '"]'); await click('button[data-pstart]');
    for (const [tab, route] of [["home", ['button[data-tab="home"]']], ["product", ['button[data-tab="product"]']],
      ["my", ['button[data-tab="home"]', 'button[data-goto="my"]']], ["rec", ['button[data-tab="product"]', 'button[data-goto="cards"]', 'button[data-find]', "wait"]],
      ["tax", ['button[data-tab="home"]', 'button[data-goto="tax"]', "consent"]]]) { // 소비 분석(spend)은 피그마 H0 홈에 진입점이 없어 뺌 (12-16)
      let skip = false;
      if (!(await pg.isVisible('nav.tabs'))) await toHub(); // C1 내 카드 실적(12-16 피그마)은 하단 탭이 없음
      for (const sel of route) {
        if (sel === 'button[data-goto="my"]' && !(await pg.$(sel))) { skip = true; break; } // 보유 iM 카드가 없으면 홈에 실적 카드가 없음 (피그마 H0)
        if (sel === "wait") { await waitLoading(); continue; }
        if (sel === "consent") { await acceptConsent(); continue; }
        await click(sel);
      }
      if (skip) continue;
      await check(pid + "/" + tab);
      if (tab === "home" || tab === "product") continue;
      const info = await pg.$("#main button[data-basis]");
      if (info) { await info.click(); clicks++; await pg.waitForTimeout(300); await check(pid + "/" + tab + " 근거"); await closeSheet(); }
      const row = await pg.$("#main button[data-detail], #main button[data-s2], #main button[data-s3]");
      if (row) {
        await row.click(); clicks++; await pg.waitForTimeout(300);
        await check(pid + "/" + tab + " 상세");
        const info2 = await pg.$("#main button[data-basis]");
        if (info2) { await info2.click(); clicks++; await pg.waitForTimeout(300); await closeSheet(); }
        await click("button[data-back]");
      }
    }
  }
  // 비활성 메뉴: 토스트만
  // 이소비 홈 '내게 맞는 카드' → 다른 카드사 소비 불러오기 시트 → A1 → A2 (피그마 12-16 P2)
  await toHub(); await click("button[data-menu]"); await click('#sheet button[data-pid="p2"]'); await click('button[data-pstart]'); await click('button[data-tab="home"]');
  await click('button[data-sheet="import"]'); await check("소비 불러오기 시트"); await click('#sheet button[data-imp]'); await waitLoading(); await check("소비 불러오기 → A2"); await click("button[data-back]");
  await toHub(); await click('nav.tabs button[data-off]'); // 연말정산 심플 화면은 하단 탭이 없음 (12-16)
  if (!(await pg.isVisible("#toast.show"))) errs.push("비활성 메뉴 토스트 없음");
  // 김실적: 홈 → A 체크(충족) 상세 → 다른 카드 안내의 결제 전 비교(숨은 화면) → 옮기기
  await toHub(); await click("button[data-menu]"); await click('#sheet button[data-pid="p1"]'); await click('button[data-pstart]'); await click('button[data-tab="home"]');
  await click('button[data-goto="my"]');
  await click('button[data-detail="C001"]');
  await check("S1-2 A 체크");
  // 피그마 12-16: C2 카드 선택 시트 · C4 결제 내역(인정/제외) · C3 결제 전 비교(결과 먼저 → 계산 근거 → 조건 바꾸기)
  await click('button[data-sheet="cardpick"]'); await check("카드 선택 시트"); await click('#sheet button[data-detail="C001"]');
  await click('button[data-go="tx"]'); await check("C4 인정"); await click('button[data-txtab="exc"]'); await check("C4 제외"); await click("button[data-back]");
  // UI팀 12-16 (05): C3 = 남은 결제 카드 바꾸기 안내 한 장 (결제 1건 입력 비교는 화면에서 뺌, 형석 결정)
  await click('#main button[data-go="c3"]'); await check("C3 안내 (A체크 링크)");
  if (!(await pg.$(".c3g-gain"))) errs.push("C3 안내에 다음 달 더 받는 할인이 없음");
  await click('#cta button[data-sheet="perfalert"]'); await check("실적 알림 시트"); await closeSheet();
  await click('#main button.c3g-card'); await check("C3 → 카드 실적 상세"); await click("button[data-back]");
  if (!(await pg.$(".c3g"))) errs.push("C3에서 연 카드 상세 → 뒤로 = C3");
  await click("button[data-back]");
  if (!(await pg.$('button[data-sheet="cardpick"]'))) errs.push("C3 → 뒤로 = 카드 실적 상세");
  // K-패스 상세 앤디 팁 → C3, 혜택 영역별 한도 시트(두 줄)
  await click('button[data-sheet="cardpick"]'); await click('#sheet button[data-detail="C002"]');
  await click("#main button.tip-go"); await check("C2 앤디 → C3"); await click("button[data-back]");
  await click('#main button[data-sheet="caps"]'); await check("혜택 영역별 한도 시트");
  if ((await pg.$$("#sheet .cap-row")).length > 3) errs.push("한도 시트는 한도 있는 영역·통합 한도만 (0원 나열 삭제)");
  await closeSheet();
  // 박연말 (07): iM 카드 1장 → 홈 실적 → 바로 A체크 상세, 앤디 → B4
  await toHub(); await click("button[data-menu]"); await click('#sheet button[data-pid="p3"]'); await click('button[data-pstart]'); await click('button[data-tab="home"]');
  await click('button[data-goto="my"]'); await check("박연말 바로 실적 상세");
  if (!(await pg.$(".c2v2"))) errs.push("박연말 실적은 목록 없이 상세여야 함");
  await click("#main button.tip-go"); if (await pg.$('button[data-consent="nts"]')) await acceptConsent(); await check("박연말 앤디 → B4");
  if (!(await pg.$('button[data-sheet="remain"]'))) errs.push("박연말 앤디 → B4(남은 12월 결제)");
  // 상품 탭 상단 (18): 고객 이름·시연 고객 버튼 없음, 전체메뉴 '기존 화면' 시트
  await toHub(); await click('button[data-tab="product"]');
  if (await pg.$("#top button[data-menu]")) errs.push("상품 탭 상단에 시연 고객 버튼이 남음");
  await click('nav.tabs button[data-x="menu"]'); await click('#main button[data-sheet="legacy"]'); await check("기존 화면 시트"); await closeSheet(); await click("button[data-back]");
  await toHub(); await click("button[data-menu]"); await click('#sheet button[data-pid="p1"]'); await click('button[data-pstart]'); await click('button[data-tab="home"]');
  // A3 가진 카드 → '내 카드 실적 보기' → 실적 상세 → 뒤로 = A3
  await toHub(); await click('button[data-tab="product"]'); await click('button[data-goto="cards"]'); await click("button[data-find]"); await waitLoading();
  if ((await pg.$$("#main .a2-vs")).length < 2) errs.push("A2 추천 카드에 2위와 차이 줄이 없음 (V3)");
  await click('#main button[data-s2="IM_TRAVEL"]'); await check("A3 트래블 추천 근거 (V3)");
  if (!(await pg.$("#main .a3w-box .a3w-wo"))) errs.push("A3 트래블에 계산에 넣은 조건·조건 빠지면 줄이 없음 (V3)");
  await click("button[data-back]");
    await click('#main button[data-s2="IM_A_CHECK"]'); await check("A3 가진 카드");
  if (await pg.$("#main .donut-wrap")) errs.push("A3 업종별 도넛은 뺐어야 함 (12-16)");
  await click('#cta button[data-detail]'); await check("A3 → 내 카드 실적"); await click("button[data-back]");
  if (!(await pg.$('#cta button[data-detail]'))) errs.push("내 카드 실적 → 뒤로 = A3");
  // 이소비: 추천 → 다른 카드도 보기 → 카드 상품 목록(신용·체크·프리미엄) → 상세 (12-14 피드백, 가정 바꾸기 삭제)
  await toHub(); await click("button[data-menu]"); await click('#sheet button[data-pid="p2"]'); await click('button[data-pstart]'); await click('button[data-tab="product"]'); await click('button[data-goto="cards"]'); await click("button[data-find]"); await waitLoading();
  if (await pg.$('button[data-sheet="mile"]')) errs.push("S2-2에 가정 바꾸기가 남아 있음");
  await click('#main button[data-goto="cards"]'); await check("카드 상품 목록");
  if ((await pg.$$("#main button[data-s2]")).length < 3) errs.push("카드 상품 목록이 비어 있음");
  for (const k of ["check", "premium", "credit"]) { await click('button[data-ckind="' + k + '"]'); await check("카드 상품 목록 " + k); }
  await click('#main button[data-s2][data-from="cards"]'); await check("카드 상품 목록 → 상세");
  await click("button[data-back]");
  if (!(await pg.$('button[data-ckind]'))) errs.push("상세에서 뒤로 가면 카드 상품 목록으로 돌아와야 함");
  // 피그마 12-16 X: 카드 상품몰 → X1 트래블 상세 → 신청 확인 시트 → X3 상품설명서 → 뒤로 뒤로 → 상품몰
  await click('button[data-ckind="credit"]'); await click('#main button[data-x="card"][data-code="IM_TRAVEL"]'); await check("X1 트래블 상세");
  await click('#cta button[data-xapply]'); await check("X 신청 확인 시트 트래블"); await closeSheet();
  await click('#main button[data-x="doc"]'); await check("X3 상품설명서");
  await click("button[data-back]"); await click("button[data-back]");
  if (!(await pg.$('button[data-ckind]'))) errs.push("X1에서 뒤로 가면 카드 상품 목록으로 돌아와야 함");
  await click('button[data-ckind="premium"]'); await click('#main button[data-x="card"][data-code="IM_ZENITH"]'); await check("X2 ZENITH 상세"); await click("button[data-back]");
  // X5 전체메뉴 · X6 검색 (이소비: iM 카드 없음 → 실적충족현황은 다른 카드사 소비 불러오기 시트)
  await click('nav.tabs button[data-x="menu"]'); await check("X5 전체메뉴 이소비");
  await click('#main button[data-sheet="import"]'); await check("X5 → 다른 카드사 소비 불러오기"); await closeSheet();
  await click('#main button[data-x="search"]'); await check("X6 검색");
  await click('button[data-xdel="tax"]'); if (await pg.$('button[data-xdel="tax"]')) errs.push("X6 최근검색어 지우기가 안 됨");
  await click("button[data-back]"); await click("button[data-back]");
  if (!(await pg.$('button[data-ckind]'))) errs.push("X5에서 뒤로 가면 원래 화면으로 돌아와야 함");
  // 김실적: 상단 바 메뉴 아이콘 → X5 → 이용내역조회(X4) → 기간·구분·카드 바꾸기
  await toHub(); await click("button[data-menu]"); await click('#sheet button[data-pid="p1"]'); await click('button[data-pstart]'); await click('button[data-tab="home"]');
  await click('nav.tabs button[data-x="menu"]'); await click('#main button[data-x="usage"]'); await check("X4 카드 이용내역 조회");
  if (!(await pg.$$(".x-tx")).length) errs.push("X4 이용내역이 비어 있음");
  for (const k of ["w1", "m6"]) await click('button[data-xper="' + k + '"]');
  await click('button[data-xkind="inst"]'); await click('button[data-xkind="all"]'); await click("button[data-xgo]");
  await click('button[data-sheet="xcard"]'); await click("#sheet button[data-xucard]:last-child"); await check("X4 카드 바꾸기");
  await click('.appbar button[data-x="search"]'); await click('#main button[data-goto="my"]'); await check("X6 → 카드 실적");
  // 박연말: 슬라이더 + 계산 기준
  await toHub(); await click("button[data-menu]"); await click('#sheet button[data-pid="p3"]'); await click('button[data-pstart]'); await click('button[data-tab="home"]'); await click('button[data-goto="tax"]'); await acceptConsent();
  // 12-16 새 피그마: 심플 삭제 → B3(기존 개선) 한 화면 + 내 상태 카드
  await check("연말정산 B3");
  if (!(await pg.$(".b3-chart"))) errs.push("B3에 기준금액 막대가 없음");
  if (!(await pg.$(".b3-state.after"))) errs.push("B3에 내 상태 카드(기준금액 넘음)가 없음");
  for (const k of ["irp", "house"]) { await click('button[data-sheet="' + k + '"]'); await check("시트 " + k); await closeSheet(); }
  await click('button[data-sheet="addcard"]'); await check("다른 카드사 카드 더하기"); await click('#sheet button[data-sheet="addcard_done"]'); await check("카드사 연결 완료"); await closeSheet();
  // 피그마 V3(12-17): 분류하지 못한 결제 줄·시트를 뺐다 (1~9월은 홈택스 자료). 대신 자료 출처 한 줄
  if (await pg.$(".b3-pend")) errs.push("B3에 분류 못한 결제 줄이 남아 있음 (V3에서 뺌)");
  if (!(await pg.$(".b3-src"))) errs.push("B3에 1~9월 홈택스 자료 안내 줄이 없음 (V3)");
  await click('button[data-sheet="taxnotice"]'); await check("안내사항 시트 (V3)"); await closeSheet();
  if (!(await pg.$(".b3-cmp"))) errs.push("B3에 신용/체크 비교 카드가 없음 (UI팀 12-16)");
  await click(".b3-cmp-go"); await check("B3 비교 카드 → B4"); await click("button[data-back]");
  await click('button[data-s3="scenario"]');
  // 총급여 슬라이더 (6단계 N4): 6,000만이면 문턱 전 → 단계 줄이 바뀌어야 함
  await pg.$eval("#s3slider", (el) => { el.value = 60000000; el.dispatchEvent(new Event("input", { bubbles: true })); });
  await pg.waitForTimeout(200); clicks++;
  await check("S3-2 총급여 슬라이더");
  if (!/남았어요/.test(await pg.$eval("#s3stage", (el) => el.innerText))) errs.push("S3-2 총급여 6,000만에서 '남았어요' 단계 줄이 안 보임");
  await click('button[data-s3income="reset"]');
  await click("button[data-back]");
  // 앞으로 이렇게 쓰면: 추천 체크카드 → S2-3 → 뒤로 → 연말정산 (N6)
  await click('#main button[data-s2][data-from="tax"]'); await check("S3-1 → S2-3 추천 체크카드");
  // 카드 신청 확인 → 완료 시트 (피그마 12-16, 화면만)
  if (await pg.$('#cta button[data-sheet="apply"]')) { await click('#cta button[data-sheet="apply"]'); await check("카드 신청 확인"); await click('#sheet button[data-sheet="applied"]'); await check("카드 신청 완료"); await closeSheet(); }
  else if (!(await pg.$('#cta button[data-detail]'))) errs.push("가진 카드 상세에는 '내 카드 실적 보기'가 있어야 함");
  await click("button[data-back]");
  if (!(await pg.$('button[data-sheet="taxbasis"]'))) errs.push("S2-3에서 뒤로 가면 연말정산으로 돌아와야 함");
  await click('button[data-sheet="taxbasis"]'); await check("S3-3");
  if (!/이 계산의 범위/.test(await pg.innerText("#sheet"))) errs.push("계산 기준 시트에 '이 계산의 범위'가 있어야 함");
  await closeSheet();

  // 홈 알림함·추천 배너 (6단계 Batch 5 N7·N9): 김실적 실적 다 채움 → S1-2, 박연말 기준금액 넘음 → S3-1, 이소비 빈 상태
  for (const [pid, expectTab] of [["p1", "my"], ["p3", "tax"], ["p2", null]]) {
    await toHub(); await click("button[data-menu]"); await click('#sheet button[data-pid="' + pid + '"]'); await click('button[data-pstart]'); await click('button[data-tab="home"]');
    await click('button[data-sheet="alerts"]'); await check(pid + " 알림함");
    const al = await pg.$("button[data-alert]");
    if (expectTab) {
      if (!al) { errs.push(pid + " 알림이 있어야 함"); await closeSheet(); continue; }
      await al.click(); clicks++; await pg.waitForTimeout(300);
      if (expectTab === "my" && !(await pg.$('button[data-sheet="caps"]'))) errs.push("p1 알림 → C2(혜택 영역별 한도 줄)로 가야 함");
      if (expectTab === "my") { await click('button[data-sheet="caps"]'); await check("C2 한도 시트"); await closeSheet(); await click('button[data-sheet="perfex"]'); await check("C2 빠진 결제 시트"); await closeSheet(); }
      if (expectTab === "tax" && !(await pg.$('button[data-sheet="taxbasis"]'))) errs.push("p3 알림 → 연말정산으로 가야 함");
      await check(pid + " 알림 → 화면");
    } else {
      if (al) errs.push(pid + " 알림이 없어야 함");
      await closeSheet();
    }
    // 피그마 H0 홈: 추천 배너 대신 실적 진입 카드·연말정산 배너 (12-16)
    await toHub(); await click('button[data-tab="home"]');
    if (await pg.$('#main button.h0-entry[data-goto]')) { await click('#main button.h0-entry[data-goto]'); await check(pid + " 홈 실적 카드 → 실적"); } else if (pid !== "p2") errs.push(pid + " 홈 실적 카드 없음");
    await toHub(); await click('button[data-tab="home"]');
    await click('#main button.h0-tax'); await check(pid + " 홈 연말정산 배너");
  }
  await pg.close();

  // ---------------------------------------------------------------- 휴대폰 너비 스크린샷·넘침 확인
  const overflow = [];
  if (shotsDir) {
    fs.mkdirSync(shotsDir, { recursive: true });
    for (const w of [360, 390]) {
      const p = await newPage(w, 2);
      for (const [q, name] of [["?p=p1&tab=home", "H-home"], ["?p=p1&tab=my&s1=detail&card=C002", "S1-2"], ["?p=p2&tab=product", "H-product"], ["?p=p3&s3=consent", "S3-consent"],
        ["?p=p2&tab=rec", "S2-2"], ["?p=p2&tab=cards", "cards"], ["?p=p2&s2=IM_TRAVEL", "S2-3"], ["?p=p3&tab=tax", "S3-1"], ["?p=p3&s3=scenario", "S3-2"], ["?p=p3&tab=home", "H-home_p3"], ["?p=p2&tab=home", "H-home_p2"]]) {
        await p.goto(url + q);
        await p.waitForTimeout(450);
        // 가로로 넘치는 요소(글자 잘림 후보): 자기 상자보다 내용이 넓은데 말줄임(ellipsis)이 아닌 것
        const over = await p.evaluate(() => {
          const out = [];
          document.querySelectorAll("#phone *").forEach((el) => {
            const cs = getComputedStyle(el);
            if (el.scrollWidth > el.clientWidth + 1 && cs.overflowX !== "visible" && cs.textOverflow !== "ellipsis" && el.tagName !== "MAIN" && !el.hasAttribute("data-hscroll") && el.tagName !== "svg" && !el.closest("svg")) out.push(el.className + ": " + (el.innerText || "").slice(0, 30));
          });
          const phone = document.getElementById("phone");
          if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push("페이지 가로 스크롤 생김");
          return out;
        });
        over.forEach((o) => overflow.push(w + "px " + name + " · " + o));
        await p.screenshot({ path: path.join(shotsDir, name + "_" + w + "px.png") });
      }
      await p.close();
    }
  }

  await browser.close();
  const ext = reqs.filter((u) => u !== url && !u.startsWith(url + "?") && !u.startsWith("data:"));
  console.log("파일: " + path.relative(ROOT, file));
  console.log("클릭 " + clicks + "회 | 요청 " + reqs.length + "건 | 외부·추가 요청 " + ext.length + "건 | 콘솔 오류·경고 " + errs.length + "건" + (shotsDir ? " | 가로 넘침 " + overflow.length + "건" : ""));
  ext.forEach((u) => console.log("  [외부 요청] " + u));
  errs.forEach((e) => console.log("  [오류] " + e));
  overflow.forEach((o) => console.log("  [넘침] " + o));
  if (shotsDir) console.log("스크린샷: " + path.relative(ROOT, shotsDir));
  process.exit(errs.length || ext.length || overflow.length ? 1 : 0);
})();
