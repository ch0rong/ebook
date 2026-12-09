/* =============================================================
   전자책 뷰어 동작 파일 (script.js)

   👉 초보자는 아래 [1] ~ [6] 의 "✏️ 수정하는 곳" 만 고치면 됩니다.
      그 아래 "건드리지 않아도 되는 부분" 은 수정하지 않아도 됩니다.
   ============================================================= */


/* =============================================================
   ✏️ [1] 페이지 이미지 목록  ← 여기에 이미지 경로를 순서대로 적으세요!
   -------------------------------------------------------------
   - 'image' 폴더에 이미지를 넣고, 아래 배열에 "image/파일이름" 을 순서대로 추가하면
     페이지가 자동으로 만들어집니다.
   - 맨 위가 1페이지(표지), 그 다음이 2페이지(면지) ... 입니다.
   ============================================================= */
const PAGES = [
  'image/image1.jpg',   // 1페이지 (앞표지)
  'image/image2.jpg',   // 2페이지 (면지)
  'image/image3.jpg',   // 3페이지 (목차)
  'image/image4.jpg',   // 4페이지 (CHAPTER 01 청년방송국 소개)
  'image/image5.jpg',   // 5페이지
  'image/image6.jpg',   // 6페이지 (CHAPTER 02 청년방송국 활동 모음)
  'image/image7.jpg',   // 7페이지
  'image/image8.jpg',   // 8페이지 (CHAPTER 03 콘텐츠 모아보기)
  'image/image9.jpg',   // 9페이지 (김나윤)
  'image/image10.jpg',  // 10페이지
  'image/image11.jpg',  // 11페이지
  'image/image12.jpg',  // 12페이지
  'image/image13.jpg',  // 13페이지
  'image/image14.jpg',  // 14페이지 (김아랑)
  'image/image15.jpg',  // 15페이지
  'image/image16.jpg',  // 16페이지
  'image/image17.jpg',  // 17페이지
  'image/image18.jpg',  // 18페이지
  'image/image19.jpg',  // 19페이지 (박희수)
  'image/image20.jpg',  // 20페이지
  'image/image21.jpg',  // 21페이지
  'image/image22.jpg',  // 22페이지
  'image/image23.jpg',  // 23페이지
  'image/image24.jpg',  // 24페이지 (안지원)
  'image/image25.jpg',  // 25페이지
  'image/image26.jpg',  // 26페이지
  'image/image27.jpg',  // 27페이지
  'image/image28.jpg',  // 28페이지
  'image/image29.jpg',  // 29페이지 (유진성)
  'image/image30.jpg',  // 30페이지
  'image/image31.jpg',  // 31페이지
  'image/image32.jpg',  // 32페이지
  'image/image33.jpg',  // 33페이지
  'image/image34.jpg',  // 34페이지 (CHAPTER 04 5기 활동을 마치며)
  'image/image35.jpg',  // 35페이지
  'image/image36.jpg',  // 36페이지
  'image/image37.jpg',  // 37페이지
  'image/image38.jpg',  // 38페이지
  'image/image39.jpg',  // 39페이지 (면지)
  'image/image40.jpg',  // 40페이지 (뒷표지)
];


/* =============================================================
   ✏️ [2] 페이지 원본 크기 (가로, 세로 픽셀)
   ============================================================= */
const PAGE_WIDTH  = 1434;
const PAGE_HEIGHT = 2024;


/* =============================================================
   ✏️ [3] 본문 내 목차 클릭 영역 설정 (투명 버튼)
   ============================================================= */
const DEBUG_HOTSPOTS = false;   // true = 좌표 찾기 모드 켜기 / false = 끄기 (실제 배포 시)

const TOC_LINKS = [
  // 3페이지 (전체 목차)
  { page: 3, target: 4,  label: '2026년 청년방송국 소개',           left: 33, top: 64.4, width: 56, height: 2.5 },
  { page: 3, target: 6,  label: '2026년 청년방송국 활동 모음',       left: 33, top: 67.1, width: 56, height: 2.5 },
  { page: 3, target: 8,  label: '2026년 청년방송국 콘텐츠 모아보기', left: 33, top: 69.9, width: 56, height: 2.5 },
  { page: 3, target: 9,  label: '김나윤',                           left: 33, top: 73.1, width: 8,  height: 2.2 },
  { page: 3, target: 14, label: '김아랑',                           left: 33, top: 75.5, width: 8,  height: 2.2 },
  { page: 3, target: 19, label: '박희수',                           left: 33, top: 78.0, width: 8,  height: 2.2 },
  { page: 3, target: 24, label: '안지원',                           left: 33, top: 80.5, width: 8,  height: 2.2 },
  { page: 3, target: 29, label: '유진성',                           left: 33, top: 82.9, width: 8,  height: 2.2 },
  { page: 3, target: 34, label: '청년방송국 5기 활동을 마치며',      left: 33, top: 86.9, width: 56, height: 2.6 },

  // 8페이지 (CHAPTER 03 콘텐츠 모아보기 - 국원 바로가기)
  { page: 8, target: 9,  label: '김나윤', left: 10, top: 48.0, width: 11, height: 2.9 },
  { page: 8, target: 14, label: '김아랑', left: 10, top: 51.5, width: 11, height: 2.9 },
  { page: 8, target: 19, label: '박희수', left: 10, top: 55.1, width: 11, height: 2.9 },
  { page: 8, target: 24, label: '안지원', left: 10, top: 58.6, width: 11, height: 2.9 },
  { page: 8, target: 29, label: '유진성', left: 10, top: 62.3, width: 11, height: 2.9 },
];


/* =============================================================
   ✏️ [4] 우측 파스텔톤 사이드 인덱스 탭(견출지) 설정
   -------------------------------------------------------------
   - label : 탭에 표시할 챕터 이름
   - page  : 클릭했을 때 이동할 챕터 시작 페이지 번호 (1부터 시작)
   - bg    : 탭 배경색 (파스텔톤)
   - color : 탭 글자색 (가독성 좋은 어두운 톤)
   - 아래 배열에 항목을 추가·수정하면 탭 개수와 색상, 이동 페이지가 자동 반영됩니다.
   ============================================================= */
const CHAPTER_TABS = [
  { label: 'CHAPTER 01', page: 4,  bg: '#FEF08A', color: '#713F12' }, // 2026년 청년방송국 소개 (4p)
  { label: 'CHAPTER 02', page: 6,  bg: '#BBF7D0', color: '#14532D' }, // 2026년 청년방송국 활동 모음 (6p)
  { label: 'CHAPTER 03', page: 8,  bg: '#BAE6FD', color: '#0C4A6E' }, // 2026년 청년방송국 콘텐츠 모아보기 (8p)
  { label: 'CHAPTER 04', page: 34, bg: '#E9D5FF', color: '#4C1D95' }, // 청년방송국 5기 활동을 마치며 (34p)
  // ⬇ 탭 5 추가 시 예시 (주석 해제 후 사용):
  // { label: 'CHAPTER 05', page: 36, bg: '#FED7AA', color: '#7C2D12' }, // 파스텔 피치 / 딥 브라운
];


/* =============================================================
   ✏️ [5] 상단 '목차' 슬라이드 패널 항목 설정
   -------------------------------------------------------------
   - sub: true 로 지정하면 하위 세부 목차(들여쓰기)로 표시됩니다.
   - dot: 파스텔 포인트 컬러 (생략 가능)
   ============================================================= */
const TOC_MENU = [
  { label: '표지',                                   page: 1 },
  { label: '목차',                                   page: 3 },
  { label: 'CHAPTER 01. 2026년 청년방송국 소개',      page: 4,  dot: '#FEF08A' },
  { label: 'CHAPTER 02. 2026년 청년방송국 활동 모음', page: 6,  dot: '#BBF7D0' },
  { label: 'CHAPTER 03. 2026년 콘텐츠 모아보기',      page: 8,  dot: '#BAE6FD' },
  { label: '김나윤',                                  page: 9,  sub: true },
  { label: '김아랑',                                  page: 14, sub: true },
  { label: '박희수',                                  page: 19, sub: true },
  { label: '안지원',                                  page: 24, sub: true },
  { label: '유진성',                                  page: 29, sub: true },
  { label: 'CHAPTER 04. 청년방송국 5기 활동을 마치며', page: 34, dot: '#E9D5FF' },
];


/* =============================================================
   ✏️ [6] 페이지 내 QR코드 클릭 링크(핫스팟) 설정
   -------------------------------------------------------------
   - 페이지 이미지 속 '기사전문보기' QR코드 영역 위에 투명 링크를 얹어
     클릭/터치 시 외부 기사 URL 이 새 탭(target="_blank")으로 열립니다.
   - 좌표(left, top, width, height)는 페이지 크기 대비 퍼센트(%) 단위라
     단면/양면 보기 및 화면 크기 변경에도 정확히 맞습니다.
   ============================================================= */
const QR_LINKS = [
  // 12페이지 (김나윤 - 나의 베스트 원고 BEST 1, 2)
  { page: 12, label: '만원의 행복은 가능할까?', url: 'https://blog.naver.com/gj-youth/224319708958', left: 77.10, top: 45.02, width: 10.16, height: 8.74 },
  { page: 12, label: '바쁜 일상을 정리하는 방법', url: 'https://blog.naver.com/gj-youth/224449916167', left: 77.10, top: 83.85, width: 10.16, height: 8.74 },

  // 13페이지 (김나윤 - BEST 3)
  { page: 13, label: '오늘 뭐 먹지?', url: 'https://blog.naver.com/gj-youth/224385707347', left: 77.49, top: 46.76, width: 10.17, height: 8.72 },

  // 17페이지 (김아랑 - 나의 베스트 원고 BEST 1, 2)
  { page: 17, label: '청년 엄마의 쉼표, 숲속에서 나를 만난 하루', url: 'https://blog.naver.com/gj-youth/224448789962', left: 78.09, top: 45.65, width: 10.17, height: 8.74 },
  { page: 17, label: '가족도, 청년도 머물고 싶은 공간', url: 'https://blog.naver.com/gj-youth/224289872177', left: 78.09, top: 82.46, width: 10.17, height: 8.74 },

  // 18페이지 (김아랑 - BEST 3, 추가 추천 주제)
  { page: 18, label: '경기광주 폭염 대비! 지역 쉼터 가이드', url: 'https://blog.naver.com/gj-youth/224354074046', left: 75.71, top: 50.27, width: 10.17, height: 8.74 },
  { page: 18, label: '청년 건강관리 오포건강지원센터', url: 'https://m.blog.naver.com/PostView.naver?blogId=gj-youth&logNo=224258850624&navType=by', left: 75.71, top: 60.58, width: 9.09, height: 7.83 },

  // 22페이지 (박희수 - 나의 베스트 원고 BEST 1, 2)
  { page: 22, label: '광주시 청년의 친환경 도전기', url: 'https://blog.naver.com/gj-youth/224252156631', left: 77.09, top: 45.04, width: 10.16, height: 8.73 },
  { page: 22, label: '서울 근교 글램핑 추천!', url: 'https://blog.naver.com/gj-youth/224352906974', left: 77.09, top: 80.05, width: 10.16, height: 8.73 },

  // 23페이지 (박희수 - BEST 3)
  { page: 23, label: '찾아가는 청년센터, 향기로운 체험으로 청년을 만나다', url: 'https://blog.naver.com/gj-youth/224395857866', left: 77.56, top: 45.23, width: 10.14, height: 8.76 },

  // 27페이지 (안지원 - 나의 베스트 원고 BEST 1, 2)
  { page: 27, label: '새로 이전한 더 누림 플랫폼, 어떻게 바뀌었을까요?', url: 'https://blog.naver.com/gj-youth/224289945970', left: 77.94, top: 43.58, width: 10.15, height: 8.73 },
  { page: 27, label: '2026 청년방송국 5기 국원을 소개합니다', url: 'https://blog.naver.com/gj-youth/224219437909', left: 77.94, top: 83.26, width: 10.15, height: 8.73 },

  // 28페이지 (안지원 - BEST 3, 추가 추천 주제)
  { page: 28, label: '사라진 집중력 되찾기! 디지털 디톡스', url: 'https://blog.naver.com/gj-youth/224371457000', left: 75.83, top: 44.85, width: 10.13, height: 8.72 },
  { page: 28, label: '청년이라면 놓쳐선 안 될 청년이음축제', url: 'https://blog.naver.com/gj-youth/224424631570', left: 75.83, top: 57.47, width: 9.09, height: 7.81 },

  // 32페이지 (유진성 - 나의 베스트 원고 BEST 1, 2)
  { page: 32, label: '지방은 빼고 활력은 더하고!', url: 'https://blog.naver.com/gj-youth/224312792944', left: 76.95, top: 45.36, width: 10.13, height: 8.76 },
  { page: 32, label: 'AI 시대, 청년들은 어떻게 활용할까?', url: 'https://blog.naver.com/gj-youth/224352861647', left: 76.95, top: 83.81, width: 10.13, height: 8.71 },

  // 33페이지 (유진성 - BEST 3)
  { page: 33, label: '무더위 싹 날리는 문화 피서!', url: 'https://blog.naver.com/gj-youth/224382204220', left: 77.46, top: 46.72, width: 10.16, height: 8.72 },
];



/* #############################################################
   ↓↓↓ 여기부터는 건드리지 않아도 되는 부분입니다 ↓↓↓
   ############################################################# */

const $ = (id) => document.getElementById(id);

const stageEl        = $('stage');
const bookSceneEl    = $('bookScene');
const bookBackdropEl = $('bookBackdrop');
const bookEl         = $('book');
const indexTabsEl    = $('indexTabs');
const pageInput      = $('pageInput');
const pageTotal      = $('pageTotal');
const tocListEl      = $('tocList');
const thumbsList     = $('thumbsList');

let pageFlip = null;


/* ---------- 1. 이미지 배열로 페이지(HTML) 자동 생성 ---------- */
function buildPages() {
  PAGES.forEach((src, i) => {
    const pageNo = i + 1;
    const page = document.createElement('div');
    page.className = 'page';

    const inner = document.createElement('div');
    inner.className = 'page-inner';
    inner.dataset.page = pageNo;

    // 실제 렌더링된 이미지(<img>) 크기·위치와 정확히 일치하는 오버레이 기준 컨테이너
    const frame = document.createElement('div');
    frame.className = 'page-frame';

    const img = document.createElement('img');
    img.alt = pageNo + '페이지';
    img.draggable = false;
    img.addEventListener('load', () => syncPageFrame(inner));
    img.src = src;
    frame.appendChild(img);

    // 이 페이지에 해당하는 목차 클릭 영역을 얹기
    TOC_LINKS.filter((link) => link.page === pageNo).forEach((link) => {
      frame.appendChild(createHotspot(link));
    });

    // 이 페이지에 해당하는 QR코드 외부 링크 영역을 얹기
    QR_LINKS.filter((qr) => qr.page === pageNo).forEach((qr) => {
      frame.appendChild(createQrHotspot(qr));
    });

    inner.appendChild(frame);
    page.appendChild(inner);
    bookEl.appendChild(page);

    if (img.complete && img.naturalWidth > 0) {
      syncPageFrame(inner);
    }
  });

  if (DEBUG_HOTSPOTS) {
    document.body.classList.add('debug');
    enableCoordinateFinder();
  }
}

function createHotspot(link) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'hotspot';
  btn.style.left   = link.left   + '%';
  btn.style.top    = link.top    + '%';
  btn.style.width  = link.width  + '%';
  btn.style.height = link.height + '%';
  btn.dataset.label  = link.label || '';
  btn.dataset.target = link.target;
  btn.setAttribute('aria-label', (link.label || '') + ' ' + link.target + '페이지로 이동');

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    goToPage(link.target);
  });
  return btn;
}

function createQrHotspot(qr) {
  const link = document.createElement('a');
  link.className = 'qr-hotspot';
  link.href = qr.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.draggable = false;
  link.style.left   = qr.left   + '%';
  link.style.top    = qr.top    + '%';
  link.style.width  = qr.width  + '%';
  link.style.height = qr.height + '%';
  link.dataset.tooltip = '클릭하여 기사 전문 보기 ↗';
  link.title = qr.label ? `${qr.label} — 클릭하여 기사 전문 보기` : '클릭하여 기사 전문 보기';
  link.setAttribute('aria-label', `${qr.label || '기사'} 전문 보기 (새 탭에서 열림)`);

  // StPageFlip 페이지 넘김(드래그/클릭/터치) 이벤트와 충돌하지 않도록 전파 차단
  ['mousedown', 'mouseup', 'pointerdown', 'pointerup', 'touchstart', 'touchend', 'click'].forEach((evt) => {
    link.addEventListener(evt, (e) => {
      e.stopPropagation();
    });
  });

  return link;
}


/* ---------- 1-1. 실제 페이지 이미지 렌더링 크기에 오버레이 기준 컨테이너(.page-frame) 동기화 ---------- */
function syncPageFrame(inner, fallbackBounds) {
  if (!inner) return;
  const frame = inner.querySelector('.page-frame');
  const img = frame && frame.querySelector('img');
  if (!frame || !img) return;

  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  if (!nw || !nh) return;

  let cw = inner.clientWidth;
  let ch = inner.clientHeight;
  if ((!cw || !ch) && fallbackBounds && fallbackBounds.pageWidth && fallbackBounds.height) {
    cw = fallbackBounds.pageWidth;
    ch = fallbackBounds.height;
  }
  if ((!cw || !ch) && pageFlip && typeof pageFlip.getBoundsRect === 'function') {
    const b = pageFlip.getBoundsRect();
    if (b && b.pageWidth && b.height) {
      cw = b.pageWidth;
      ch = b.height;
    }
  }
  if (!cw || !ch) {
    cw = PAGE_WIDTH;
    ch = PAGE_HEIGHT;
  }

  const containerRatio = cw / ch;
  const imageRatio = nw / nh;

  let widthPct = 100;
  let heightPct = 100;
  let leftPct = 0;
  let topPct = 0;

  if (imageRatio < containerRatio) {
    // 이미지가 페이지 박스보다 세로로 더 길 때: 높이 100% 기준, 좌우 여백만큼 중앙 정렬
    widthPct = (imageRatio / containerRatio) * 100;
    leftPct = (100 - widthPct) / 2;
  } else if (imageRatio > containerRatio) {
    // 이미지가 페이지 박스보다 가로로 더 넓을 때: 너비 100% 기준, 상하 여백만큼 중앙 정렬
    heightPct = (containerRatio / imageRatio) * 100;
    topPct = (100 - heightPct) / 2;
  }

  frame.style.left   = leftPct.toFixed(4) + '%';
  frame.style.top    = topPct.toFixed(4) + '%';
  frame.style.width  = widthPct.toFixed(4) + '%';
  frame.style.height = heightPct.toFixed(4) + '%';
}

function syncAllPageFrames() {
  const bounds = pageFlip && typeof pageFlip.getBoundsRect === 'function'
    ? pageFlip.getBoundsRect()
    : null;
  bookEl.querySelectorAll('.page-inner').forEach((inner) => {
    syncPageFrame(inner, bounds);
  });
}


/* ---------- 2. 특정 페이지로 이동 (1페이지부터 시작, 양면/단면 모두 정확 매핑) ---------- */
function goToPage(pageNo) {
  if (!pageFlip) return;
  const total = pageFlip.getPageCount();
  const targetPage = Math.min(Math.max(parseInt(pageNo, 10) || 1, 1), total);
  const targetIndex = targetPage - 1;
  if (visiblePages().includes(targetPage)) return;

  // 양면(landscape) 보기에서 표지(0) 이후 펼침면은 [1,2], [3,4], [5,6]... 쌍으로 묶이므로
  // 해당 펼침면의 왼쪽(홀수) 인덱스로 정규화해 오프셋 밀림을 방지합니다.
  let flipIndex = targetIndex;
  if (pageFlip.getOrientation() === 'landscape' && targetIndex > 0 && targetIndex < total - 1) {
    flipIndex = targetIndex % 2 === 1 ? targetIndex : targetIndex - 1;
  }

  const state = typeof pageFlip.getState === 'function' ? pageFlip.getState() : 'read';
  if (state === 'flipping' || state === 'user_fold') {
    pageFlip.turnToPage(flipIndex);
    updateUI();
  } else {
    pageFlip.flip(flipIndex);
  }
}


/* ---------- 3. 책장 넘김 라이브러리 시작 ---------- */
function initFlipbook() {
  pageFlip = new St.PageFlip(bookEl, {
    width:  PAGE_WIDTH,
    height: PAGE_HEIGHT,
    size: 'stretch',
    autoSize: false,
    minWidth: 280,
    maxWidth: 3000,
    minHeight: 200,
    maxHeight: 4000,
    showCover: true,
    usePortrait: true,
    drawShadow: true,
    maxShadowOpacity: 0.45,
    flippingTime: 800,
    mobileScrollSupport: false,
    clickEventForward: true,
    swipeDistance: 30,
  });

  pageFlip.loadFromHTML(bookEl.querySelectorAll('.page'));
  fixHardPageBug();

  pageFlip.on('flip', updateUI);
  pageFlip.on('changeOrientation', updateUI);
  pageFlip.on('init', updateUI);
  pageFlip.on('changeState', (e) => {
    isTurning = e.data === 'user_fold' || e.data === 'flipping';
    updateCoverShift();
    syncAllPageFrames();
  });

  const scheduleSync = () => {
    updateCoverShift();
    requestAnimationFrame(syncBookDecorations);
  };
  window.addEventListener('resize', scheduleSync);
  document.addEventListener('fullscreenchange', () => {
    syncFullscreenButton();
    scheduleSync();
  });
  if (typeof ResizeObserver === 'function') {
    new ResizeObserver(scheduleSync).observe(bookEl);
  }

  // 주소 끝에 #5 처럼 붙어 있으면 해당 페이지로 바로 열기 (링크 공유용)
  const startPage = parseInt(location.hash.replace('#', ''), 10);
  if (startPage > 1) pageFlip.turnToPage(Math.min(startPage, PAGES.length) - 1);

  pageTotal.textContent = PAGES.length;
  updateUI();
  requestAnimationFrame(syncBookDecorations);
}


/* ---------- 3-1. 라이브러리 버그 수정 (표지 넘길 때 왼쪽 면 위치 보정) ---------- */
function fixHardPageBug() {
  const proto = Object.getPrototypeOf(pageFlip.getPage(0));
  if (!proto || typeof proto.drawHard !== 'function' || proto.drawHardFixed) return;

  const originalDrawHard = proto.drawHard;
  proto.drawHard = function (commonStyle = '') {
    originalDrawHard.call(this, commonStyle);
    if (this.orientation === 0) {
      const left = this.render.getRect().left;
      this.element.style.transform =
        `translate3d(${left}px, 0, 0) rotateY(${this.state.hardDrawingAngle}deg)`;
    }
  };
  proto.drawHardFixed = true;
}


/* ---------- 4. 페이지 번호 / 버튼 / 탭 / 목차 상태 갱신 ---------- */
function visiblePages() {
  const idx   = pageFlip.getCurrentPageIndex();
  const total = pageFlip.getPageCount();

  if (pageFlip.getOrientation() === 'portrait' || idx === 0) return [idx + 1];

  const left = idx % 2 === 1 ? idx : idx - 1;
  return left + 1 < total ? [left + 1, left + 2] : [left + 1];
}

function updateUI() {
  if (!pageFlip) return;
  const shown = visiblePages();
  const total = pageFlip.getPageCount();

  if (document.activeElement !== pageInput) pageInput.value = shown.join('-');

  const atStart = shown[0] === 1;
  const atEnd   = shown[shown.length - 1] === total;
  $('btnFirst').disabled = $('btnPrev').disabled = $('sidePrev').disabled = atStart;
  $('btnLast').disabled  = $('btnNext').disabled = $('sideNext').disabled = atEnd;

  // 탐색 썸네일 모달 현재 페이지 강조
  thumbsList.querySelectorAll('button').forEach((btn) => {
    btn.classList.toggle('is-current', shown.includes(Number(btn.dataset.page)));
  });

  // 첫 페이지(1p/앞표지) 및 마지막 페이지(뒷표지)에서는 챕터 인덱스 탭 숨김
  // 본문 페이지(2p ~ 마지막 전 페이지)에서만 표시
  if (indexTabsEl) {
    const isCoverOrBack = atStart || atEnd || !CHAPTER_TABS.length;
    const visibilityChanged = indexTabsEl.hidden !== isCoverOrBack;
    indexTabsEl.hidden = isCoverOrBack;
    if (visibilityChanged && window.matchMedia('(max-width: 768px)').matches) {
      requestAnimationFrame(() => {
        if (pageFlip && typeof pageFlip.update === 'function') pageFlip.update();
      });
    }
  }

  // 목차 패널 및 사이드 인덱스 탭 Active 상태 갱신
  updateActiveTocItem(shown);
  updateActiveIndexTab(shown);

  // 자동넘김 중 마지막 페이지에 도달하면 자동 정지
  if (autoplayTimer && atEnd) {
    stopAutoplay();
  }

  try { history.replaceState(null, '', '#' + shown[0]); } catch (e) { /* 일부 환경 무시 */ }
  updateCoverShift();
}


/* ---------- 4-1. 앞표지/뒷표지 중앙 정렬 및 그림자·사이드탭 위치 동기화 ---------- */
let isTurning = false;

function updateCoverShift() {
  if (!pageFlip) return;
  const holder = document.querySelector('.book-holder');
  let shift = 0;

  if (pageFlip.getOrientation() === 'landscape' && !isTurning) {
    const shown = visiblePages();
    const pageWidth = pageFlip.getBoundsRect().pageWidth;
    const total = pageFlip.getPageCount();

    if (shown.length === 1 && shown[0] === 1) shift = -pageWidth / 2;
    else if (shown.length === 1 && shown[0] === total) shift = pageWidth / 2;
  }
  holder.style.transform = shift ? `translateX(${shift}px)` : '';
  syncBookDecorations();
}

function syncBookDecorations() {
  if (!pageFlip) return;
  syncAllPageFrames();
  const holder = document.querySelector('.book-holder');
  const bounds = pageFlip.getBoundsRect();
  if (!holder || !bounds || !bounds.width || !bounds.height) return;

  const isMobile = window.matchMedia('(max-width: 768px)').matches;
  const isLandscape = pageFlip.getOrientation() === 'landscape';
  const shown = visiblePages();
  const total = pageFlip.getPageCount();
  const isSingleCover = isLandscape && !isTurning && shown.length === 1 && (shown[0] === 1 || shown[0] === total);

  // 1) 책 바깥 입체 그림자(bookBackdrop) 위치 및 너비 동기화
  if (bookBackdropEl) {
    const baseLeft = holder.offsetLeft + bounds.left;
    const baseTop  = holder.offsetTop + bounds.top;
    const shadowLeft  = isSingleCover ? baseLeft + bounds.pageWidth / 2 : baseLeft;
    const shadowWidth = isSingleCover ? bounds.pageWidth : bounds.width;

    bookBackdropEl.style.left   = shadowLeft + 'px';
    bookBackdropEl.style.top    = baseTop + 'px';
    bookBackdropEl.style.width  = shadowWidth + 'px';
    bookBackdropEl.style.height = bounds.height + 'px';
    bookBackdropEl.classList.add('is-ready');
  }

  // 2) 우측 파스텔톤 사이드 인덱스 탭 위치 동기화 (앞/뒷표지 숨김 상태면 건너뜀)
  if (!indexTabsEl || !CHAPTER_TABS.length || indexTabsEl.hidden) return;

  if (isMobile) {
    indexTabsEl.style.left = '';
    indexTabsEl.style.top = '';
    indexTabsEl.style.height = '';
    indexTabsEl.style.transform = '';
    indexTabsEl.classList.add('is-ready');
    return;
  }

  indexTabsEl.style.left   = (holder.offsetLeft + bounds.left + bounds.width) + 'px';
  indexTabsEl.style.top    = (holder.offsetTop + bounds.top) + 'px';
  indexTabsEl.style.height = bounds.height + 'px';

  // 앞표지·뒷표지로 책 너비가 절반이 될 때도 실제 오른쪽 끝선에 밀착
  const tabShift = isSingleCover ? -bounds.pageWidth / 2 : 0;
  indexTabsEl.style.transform = tabShift ? `translateX(${tabShift}px)` : '';
  indexTabsEl.classList.add('is-ready');
}


/* ---------- 4-2. 우측 파스텔톤 사이드 인덱스 탭(견출지) 생성 · Active ---------- */
const TAB_FALLBACK_PALETTE = [
  { bg: '#FEF08A', color: '#713F12' },
  { bg: '#BBF7D0', color: '#14532D' },
  { bg: '#BAE6FD', color: '#0C4A6E' },
  { bg: '#E9D5FF', color: '#4C1D95' },
  { bg: '#FED7AA', color: '#7C2D12' },
  { bg: '#FECDD3', color: '#881337' },
];

function buildIndexTabs() {
  if (!indexTabsEl) return;
  indexTabsEl.innerHTML = '';

  if (!CHAPTER_TABS.length) {
    indexTabsEl.hidden = true;
    return;
  }
  // 초기 로드(1페이지 표지) 시 깜빡이지 않도록 기본 숨김 유지 (updateUI 에서 본문 진입 시 표시)
  indexTabsEl.hidden = true;

  CHAPTER_TABS.forEach((tab, idx) => {
    const fallback = TAB_FALLBACK_PALETTE[idx % TAB_FALLBACK_PALETTE.length];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'index-tab';
    btn.textContent = tab.label;
    btn.dataset.page = tab.page;
    btn.title = `${tab.label} (${tab.page}p)`;
    btn.setAttribute('aria-label', `${tab.label} ${tab.page}페이지로 이동`);
    btn.style.setProperty('--tab-bg', tab.bg || fallback.bg);
    btn.style.setProperty('--tab-color', tab.color || fallback.color);

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      goToPage(tab.page);
    });

    indexTabsEl.appendChild(btn);
  });
}

function updateActiveIndexTab(shown) {
  if (!indexTabsEl || !CHAPTER_TABS.length) return;
  const currentPage = shown[shown.length - 1];

  let activeIndex = -1;
  let activePage  = -1;
  CHAPTER_TABS.forEach((tab, idx) => {
    const startPage = parseInt(tab.page, 10);
    if (!Number.isNaN(startPage) && startPage <= currentPage && startPage >= activePage) {
      activePage  = startPage;
      activeIndex = idx;
    }
  });

  const isMobile = window.matchMedia('(max-width: 768px)').matches;
  indexTabsEl.querySelectorAll('.index-tab').forEach((btn, idx) => {
    const isActive = idx === activeIndex;
    btn.classList.toggle('is-active', isActive);
    if (isActive) {
      btn.setAttribute('aria-current', 'location');
      if (isMobile) {
        btn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
      }
    } else {
      btn.removeAttribute('aria-current');
    }
  });
}


/* ---------- 5. 상단 목차 슬라이드 패널 ---------- */
function buildTocPanel() {
  if (!tocListEl) return;
  tocListEl.innerHTML = '';

  TOC_MENU.forEach((item) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'toc-item-btn' + (item.sub ? ' is-sub' : '');
    btn.dataset.page = item.page;

    const left = document.createElement('span');
    left.className = 'toc-item-left';

    if (item.dot) {
      const dot = document.createElement('span');
      dot.className = 'toc-dot';
      dot.style.backgroundColor = item.dot;
      left.appendChild(dot);
    }

    const label = document.createElement('span');
    label.className = 'toc-label';
    label.textContent = item.label;
    left.appendChild(label);

    const pageSpan = document.createElement('span');
    pageSpan.className = 'toc-page';
    pageSpan.textContent = item.page + 'p';

    btn.appendChild(left);
    btn.appendChild(pageSpan);

    btn.addEventListener('click', () => {
      toggleToc(false);
      goToPage(item.page);
    });

    li.appendChild(btn);
    tocListEl.appendChild(li);
  });
}

function updateActiveTocItem(shown) {
  if (!tocListEl) return;
  const currentPage = shown[shown.length - 1];
  let activeIdx = -1;
  let activePage = -1;

  TOC_MENU.forEach((item, idx) => {
    if (item.page <= currentPage && item.page >= activePage) {
      activePage = item.page;
      activeIdx = idx;
    }
  });

  tocListEl.querySelectorAll('.toc-item-btn').forEach((btn, idx) => {
    btn.classList.toggle('is-current', idx === activeIdx);
  });
}

function toggleToc(force) {
  const panel = $('tocPanel');
  const backdrop = $('tocBackdrop');
  const btn = $('btnToc');
  const open = force === undefined ? panel.hidden : Boolean(force);

  if (open) {
    toggleThumbs(false);
    toggleHelp(false);
  }
  panel.hidden = !open;
  backdrop.hidden = !open;
  btn.classList.toggle('is-active', open);
  btn.setAttribute('aria-expanded', String(open));
}


/* ---------- 6. 탐색(전체 페이지 썸네일) 모달 & 도움말 모달 ---------- */
function buildThumbs() {
  PAGES.forEach((src, i) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.page = i + 1;
    btn.innerHTML = `<img src="${src}" alt="" loading="lazy">${i + 1}p`;
    btn.addEventListener('click', () => {
      toggleThumbs(false);
      goToPage(i + 1);
    });
    li.appendChild(btn);
    thumbsList.appendChild(li);
  });
}

function toggleThumbs(force) {
  const modal = $('thumbsPanel');
  const btn = $('btnThumbs');
  const open = force === undefined ? modal.hidden : Boolean(force);

  if (open) {
    toggleToc(false);
    toggleHelp(false);
  }
  modal.hidden = !open;
  btn.classList.toggle('is-active', open);
}

function toggleHelp(force) {
  const modal = $('helpModal');
  const btn = $('btnHelp');
  const open = force === undefined ? modal.hidden : Boolean(force);

  if (open) {
    toggleToc(false);
    toggleThumbs(false);
  }
  modal.hidden = !open;
  btn.classList.toggle('is-active', open);
}

function closeAllOverlays() {
  const wasOpen = !$('tocPanel').hidden || !$('thumbsPanel').hidden || !$('helpModal').hidden;
  toggleToc(false);
  toggleThumbs(false);
  toggleHelp(false);
  return wasOpen;
}


/* ---------- 7. 확대/축소 & 드래그 이동 (Pan) ---------- */
const ZOOM_SCALE = 1.45;
let isZoomed = false;
let panX = 0;
let panY = 0;
let isDraggingPan = false;
let dragStartX = 0;
let dragStartY = 0;
let dragOriginX = 0;
let dragOriginY = 0;

function applyZoomTransform() {
  if (!isZoomed) {
    bookSceneEl.style.transform = '';
    return;
  }
  const maxX = stageEl.clientWidth * 0.35;
  const maxY = stageEl.clientHeight * 0.35;
  panX = Math.max(-maxX, Math.min(maxX, panX));
  panY = Math.max(-maxY, Math.min(maxY, panY));
  bookSceneEl.style.transform = `translate(${panX}px, ${panY}px) scale(${ZOOM_SCALE})`;
}

function setZoom(enable) {
  isZoomed = enable === undefined ? !isZoomed : Boolean(enable);
  if (!isZoomed) {
    panX = 0;
    panY = 0;
  }
  applyZoomTransform();

  const btn = $('btnZoom');
  stageEl.classList.toggle('is-zoomed', isZoomed);
  btn.classList.toggle('is-active', isZoomed);
  btn.setAttribute('aria-pressed', String(isZoomed));
  btn.querySelector('.icon-zoom-in').hidden = isZoomed;
  btn.querySelector('.icon-zoom-out').hidden = !isZoomed;
  $('zoomLabel').textContent = isZoomed ? '축소' : '확대';
  $('zoomHint').hidden = !isZoomed;
}

function bindZoomPan() {
  const isInteractiveTarget = (target) =>
    Boolean(target && target.closest && target.closest('button, a, .index-tab, .side-arrow, .hotspot, .qr-hotspot'));

  // 확대 상태에서 책장 드래그(StPageFlip) 대신 화면 이동(Pan)이 우선 동작하도록 처리
  ['mousedown', 'touchstart'].forEach((evt) => {
    stageEl.addEventListener(evt, (e) => {
      if (!isZoomed || isInteractiveTarget(e.target)) return;
      e.stopPropagation();
    }, true);
  });

  stageEl.addEventListener('pointerdown', (e) => {
    if (!isZoomed || isInteractiveTarget(e.target)) return;

    isDraggingPan = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragOriginX = panX;
    dragOriginY = panY;
    stageEl.classList.add('is-dragging');
    stageEl.setPointerCapture && stageEl.setPointerCapture(e.pointerId);
    e.preventDefault();
    e.stopPropagation();
  }, true);

  stageEl.addEventListener('pointermove', (e) => {
    if (!isDraggingPan) return;
    panX = dragOriginX + (e.clientX - dragStartX);
    panY = dragOriginY + (e.clientY - dragStartY);
    applyZoomTransform();
    e.stopPropagation();
  }, true);

  const endDrag = (e) => {
    if (!isDraggingPan) return;
    isDraggingPan = false;
    stageEl.classList.remove('is-dragging');
    stageEl.releasePointerCapture && stageEl.releasePointerCapture(e.pointerId);
  };
  stageEl.addEventListener('pointerup', endDrag, true);
  stageEl.addEventListener('pointercancel', endDrag, true);

  // 확대 상태에서 마우스 휠로 부드럽게 상하/좌우 스크롤
  stageEl.addEventListener('wheel', (e) => {
    if (!isZoomed) return;
    e.preventDefault();
    panX -= e.deltaX * 0.6;
    panY -= e.deltaY * 0.6;
    applyZoomTransform();
  }, { passive: false });
}


/* ---------- 8. 자동넘김 (3초 간격 재생/일시정지) ---------- */
const AUTOPLAY_INTERVAL_MS = 3000;
let autoplayTimer = null;

function startAutoplay() {
  if (!pageFlip || autoplayTimer) return;
  const shown = visiblePages();
  const total = pageFlip.getPageCount();
  if (shown[shown.length - 1] >= total) {
    goToPage(1);
  }

  autoplayTimer = setInterval(() => {
    if (!pageFlip) return stopAutoplay();
    const cur = visiblePages();
    if (cur[cur.length - 1] >= pageFlip.getPageCount()) {
      stopAutoplay();
      return;
    }
    pageFlip.flipNext();
  }, AUTOPLAY_INTERVAL_MS);

  syncAutoplayButton();
}

function stopAutoplay() {
  if (autoplayTimer) {
    clearInterval(autoplayTimer);
    autoplayTimer = null;
  }
  syncAutoplayButton();
}

function toggleAutoplay() {
  if (autoplayTimer) stopAutoplay();
  else startAutoplay();
}

function syncAutoplayButton() {
  const active = Boolean(autoplayTimer);
  const btn = $('btnAutoplay');
  btn.classList.toggle('is-active', active);
  btn.setAttribute('aria-pressed', String(active));
  btn.querySelector('.icon-play').hidden = active;
  btn.querySelector('.icon-pause').hidden = !active;
  $('autoplayLabel').textContent = active ? '일시정지' : '자동넘김';
}

function syncFullscreenButton() {
  const active = Boolean(document.fullscreenElement);
  const btn = $('btnFullscreen');
  btn.classList.toggle('is-active', active);
  btn.setAttribute('aria-pressed', String(active));
}


/* ---------- 9. 상단 툴바 · 화살표 · 키보드 연결 ---------- */
function bindControls() {
  const next = () => pageFlip && pageFlip.flipNext();
  const prev = () => pageFlip && pageFlip.flipPrev();

  // 중앙 페이지 이동 화살표 + 좌우 큰 화살표
  $('btnNext').addEventListener('click', next);
  $('btnPrev').addEventListener('click', prev);
  $('sideNext').addEventListener('click', next);
  $('sidePrev').addEventListener('click', prev);
  $('btnFirst').addEventListener('click', () => goToPage(1));
  $('btnLast').addEventListener('click', () => goToPage(PAGES.length));

  // 페이지 번호 입력 후 Enter
  $('pageForm').addEventListener('submit', (e) => {
    e.preventDefault();
    goToPage(pageInput.value.split('-')[0]);
    pageInput.blur();
  });
  pageInput.addEventListener('focus', () => pageInput.select());
  pageInput.addEventListener('blur', updateUI);

  // 우측 유틸리티 8종
  // 1) 목차
  $('btnToc').addEventListener('click', () => toggleToc());
  $('btnTocClose').addEventListener('click', () => toggleToc(false));
  $('tocBackdrop').addEventListener('click', () => toggleToc(false));

  // 2) 탐색 (전체 페이지 썸네일 모달)
  $('btnThumbs').addEventListener('click', () => toggleThumbs());
  $('btnThumbsClose').addEventListener('click', () => toggleThumbs(false));
  $('thumbsPanel').addEventListener('click', (e) => {
    if (e.target === $('thumbsPanel')) toggleThumbs(false);
  });

  // 3) 인쇄
  $('btnPrint').addEventListener('click', () => window.print());

  // 4) 확대
  $('btnZoom').addEventListener('click', () => setZoom());

  // 5) 자동넘김
  $('btnAutoplay').addEventListener('click', toggleAutoplay);

  // 6) 도움말
  $('btnHelp').addEventListener('click', () => toggleHelp());
  $('btnHelpClose').addEventListener('click', () => toggleHelp(false));
  $('helpModal').addEventListener('click', (e) => {
    if (e.target === $('helpModal')) toggleHelp(false);
  });

  // 7) 전체화면
  $('btnFullscreen').addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen && document.exitFullscreen();
    }
  });

  // 8) 닫기
  $('btnClose').addEventListener('click', () => {
    window.close();
  });

  // 키보드 ← → Home End ESC
  document.addEventListener('keydown', (e) => {
    if (e.target === pageInput) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') next();
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') prev();
    else if (e.key === 'Home') goToPage(1);
    else if (e.key === 'End') goToPage(PAGES.length);
    else if (e.key === 'Escape') {
      if (!closeAllOverlays() && isZoomed) {
        setZoom(false);
      }
    }
  });

  bindZoomPan();
}


/* ---------- 10. 좌표 찾기 모드 (DEBUG_HOTSPOTS = true 일 때만) ---------- */
function enableCoordinateFinder() {
  const badge = $('coordBadge');
  badge.hidden = false;
  badge.textContent = '페이지 위에 마우스를 올려보세요';

  bookEl.addEventListener('mousemove', (e) => {
    const inner = e.target.closest('.page-inner');
    if (!inner) return;
    const frame = inner.querySelector('.page-frame') || inner;
    const rect = frame.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    badge.textContent = `${inner.dataset.page}페이지  left: ${x.toFixed(2)}  top: ${y.toFixed(2)}`;
  });
}


/* ---------- 11. 처음 이미지들을 미리 불러온 뒤 책 시작 ---------- */
function preload(srcList) {
  return Promise.all(srcList.map((src) => new Promise((resolve) => {
    const img = new Image();
    img.onload = img.onerror = resolve;
    img.src = src;
  })));
}

buildPages();
buildIndexTabs();
buildTocPanel();
buildThumbs();
bindControls();

// 앞쪽 3장만 먼저 불러오고 바로 보여줌 (나머지는 넘기는 동안 불러옴)
preload(PAGES.slice(0, 3)).then(() => {
  initFlipbook();
  $('loader').classList.add('is-hidden');
});
