/* =============================================================
   전자책 뷰어 동작 파일 (script.js)

   👉 초보자는 아래 [1] ~ [3] 의 "✏️ 수정하는 곳" 만 고치면 됩니다.
      그 아래 "건드리지 않아도 되는 부분" 은 수정하지 않아도 됩니다.
   ============================================================= */


/* =============================================================
   ✏️ [1] 페이지 이미지 목록  ← 여기에 이미지 경로를 순서대로 적으세요!
   -------------------------------------------------------------
   - 'image' 폴더에 이미지를 넣고, 아래 배열에 "image/파일이름" 을 순서대로 추가하면
     페이지가 자동으로 만들어집니다.
   - 맨 위가 1페이지(표지), 그 다음이 2페이지(목차) ... 입니다.
   - 페이지를 추가하려면: 마지막 줄 뒤에 쉼표(,)를 찍고  'image/image8.png'  처럼 한 줄 추가
   - 파일 확장자(.png / .jpg)는 실제 파일과 똑같아야 합니다. (대소문자도 구분해요!)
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
   -------------------------------------------------------------
   - 책의 "비율"을 정하는 값입니다. 화면 크기에 맞춰 자동으로 늘었다 줄었다 하지만,
     가로:세로 비율은 이 값을 따릅니다.
   - 이미지 파일 → 마우스 오른쪽 → 속성 → 자세히 에서 크기를 확인할 수 있어요.
   ============================================================= */
const PAGE_WIDTH  = 1434;
const PAGE_HEIGHT = 2024;


/* =============================================================
   ✏️ [3] 목차 클릭 영역 설정  ← 목차에서 이름을 누르면 해당 페이지로 이동!
   -------------------------------------------------------------
   한 줄 = 클릭 영역 1개 입니다. 각 항목의 뜻은 다음과 같습니다.

     page   : 클릭 영역을 올릴 페이지 번호 (목차가 2페이지이므로 2)
     target : 클릭했을 때 이동할 페이지 번호
     label  : 이름표 (화면에는 안 보이고, 좌표 찾기 모드와 시각장애인용 읽기에서 사용)
     left   : 페이지 왼쪽 끝에서부터 떨어진 거리   (%)
     top    : 페이지 위쪽 끝에서부터 떨어진 거리   (%)
     width  : 클릭 영역의 가로 길이               (%)
     height : 클릭 영역의 세로 길이               (%)

   ※ 숫자는 모두 "페이지 크기에 대한 퍼센트(%)" 입니다.
     그래서 PC/모바일 어디서 보든 같은 위치에 정확히 붙어 있어요.
     예) left: 10, top: 30  →  왼쪽에서 10%, 위에서 30% 지점

   📍 좌표 쉽게 찾는 법
     1) 바로 아래 DEBUG_HOTSPOTS 를 true 로 바꾸고 저장 → 브라우저 새로고침
     2) 목차 페이지 위에 마우스를 올리면 왼쪽 아래 빨간 상자에 x%, y% 가 표시됩니다.
     3) 이름의 "왼쪽 위 모서리"에 마우스를 대고 나온 숫자 → left, top 에 입력
     4) 클릭 영역은 빨간 점선 상자로 보이므로 위치를 눈으로 확인하며 조정
     5) 다 끝나면 DEBUG_HOTSPOTS 를 다시 false 로!
   ============================================================= */
const DEBUG_HOTSPOTS = false;   // true = 좌표 찾기 모드 켜기 / false = 끄기 (실제 배포 시)

const TOC_LINKS = [
  // 3페이지 (전체 목차)
  { page: 3, target: 4,  label: '2026년 청년방송국 소개',         left: 33, top: 64.4, width: 56, height: 2.5 },
  { page: 3, target: 6,  label: '2026년 청년방송국 활동 모음',     left: 33, top: 67.1, width: 56, height: 2.5 },
  { page: 3, target: 8,  label: '2026년 청년방송국 콘텐츠 모아보기', left: 33, top: 69.9, width: 56, height: 2.5 },
  { page: 3, target: 9,  label: '김나윤',                         left: 33, top: 73.1, width: 8,  height: 2.2 },
  { page: 3, target: 14, label: '김아랑',                         left: 33, top: 75.5, width: 8,  height: 2.2 },
  { page: 3, target: 19, label: '박희수',                         left: 33, top: 78.0, width: 8,  height: 2.2 },
  { page: 3, target: 24, label: '안지원',                         left: 33, top: 80.5, width: 8,  height: 2.2 },
  { page: 3, target: 29, label: '유진성',                         left: 33, top: 82.9, width: 8,  height: 2.2 },
  { page: 3, target: 34, label: '청년방송국 5기 활동을 마치며',    left: 33, top: 86.9, width: 56, height: 2.6 },

  // 8페이지 (CHAPTER 03 콘텐츠 모아보기 - 국원 바로가기)
  { page: 8, target: 9,  label: '김나윤', left: 10, top: 48.0, width: 11, height: 2.9 },
  { page: 8, target: 14, label: '김아랑', left: 10, top: 51.5, width: 11, height: 2.9 },
  { page: 8, target: 19, label: '박희수', left: 10, top: 55.1, width: 11, height: 2.9 },
  { page: 8, target: 24, label: '안지원', left: 10, top: 58.6, width: 11, height: 2.9 },
  { page: 8, target: 29, label: '유진성', left: 10, top: 62.3, width: 11, height: 2.9 },

  // ⬇ 항목을 더 추가하려면 위 줄을 복사해서 붙여넣고 숫자만 바꾸세요. (줄 끝 쉼표 잊지 말기!)
];



/* #############################################################
   ↓↓↓ 여기부터는 건드리지 않아도 되는 부분입니다 ↓↓↓
   ############################################################# */

const $ = (id) => document.getElementById(id);

const bookEl     = $('book');
const pageInput  = $('pageInput');
const pageTotal  = $('pageTotal');
const thumbsList = $('thumbsList');

let pageFlip = null;


/* ---------- 1. 이미지 배열로 페이지(HTML) 자동 생성 ---------- */
function buildPages() {
  PAGES.forEach((src, i) => {
    const pageNo = i + 1;
    const page = document.createElement('div');
    page.className = 'page';
    // ※ 앞표지(와 페이지 수가 홀수일 때 뒷표지)는 라이브러리가 자동으로 '딱딱한 표지'로 넘깁니다.

    const inner = document.createElement('div');
    inner.className = 'page-inner';
    inner.dataset.page = pageNo;

    const img = document.createElement('img');
    img.src = src;
    img.alt = pageNo + '페이지';
    img.draggable = false;
    inner.appendChild(img);

    // 이 페이지에 해당하는 목차 클릭 영역을 얹기
    TOC_LINKS.filter((link) => link.page === pageNo).forEach((link) => {
      inner.appendChild(createHotspot(link));
    });

    page.appendChild(inner);
    bookEl.appendChild(page);
  });

  if (DEBUG_HOTSPOTS) {
    document.body.classList.add('debug');
    enableCoordinateFinder();
  }
}

/* 투명 클릭 영역 만들기 (button 태그라서 책장 넘김 드래그와 충돌하지 않음) */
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


/* ---------- 2. 특정 페이지로 이동 (사람이 보는 페이지 번호 기준, 1부터 시작) ---------- */
function goToPage(pageNo) {
  if (!pageFlip) return;
  const total = pageFlip.getPageCount();
  const index = Math.min(Math.max(parseInt(pageNo, 10) || 1, 1), total) - 1;
  if (visiblePages().includes(index + 1)) return;
  pageFlip.flip(index);   // 책장 넘기는 애니메이션과 함께 이동
}


/* ---------- 3. 책장 넘김 라이브러리 시작 ---------- */
function initFlipbook() {
  pageFlip = new St.PageFlip(bookEl, {
    width:  PAGE_WIDTH,          // 비율 계산용 기준 크기
    height: PAGE_HEIGHT,
    size: 'stretch',             // 화면 크기에 맞춰 자동으로 크기 조절
    autoSize: false,
    minWidth: 280,               // 책 영역 가로가 (이 값 × 2)보다 좁으면 한 쪽씩 보기(모바일)
    maxWidth: 3000,
    minHeight: 200,
    maxHeight: 4000,
    showCover: true,             // 1페이지는 표지로 단독 표시
    usePortrait: true,           // 좁은 화면에서는 한 페이지씩
    drawShadow: true,
    maxShadowOpacity: 0.5,
    flippingTime: 800,           // 넘김 속도 (밀리초, 클수록 느림)
    mobileScrollSupport: false,  // 모바일 스와이프로 넘기기
    clickEventForward: true,     // 목차 버튼 클릭이 정상 동작하도록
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
  });
  window.addEventListener('resize', updateCoverShift);

  // 주소 끝에 #5 처럼 붙어 있으면 해당 페이지로 바로 열기 (링크 공유용)
  const startPage = parseInt(location.hash.replace('#', ''), 10);
  if (startPage > 1) pageFlip.turnToPage(Math.min(startPage, PAGES.length) - 1);

  pageTotal.textContent = PAGES.length;
  updateUI();
}


/* ---------- 3-1. 라이브러리 버그 수정 (표지 넘길 때 페이지가 왼쪽 끝으로 튀는 현상) ----------
   딱딱한 표지가 넘어가는 동안 왼쪽에 그려지는 면의 위치 계산에서
   라이브러리가 '책이 화면 가운데로 옮겨진 거리(left)'를 빠뜨립니다.
   그래서 그 면이 화면 왼쪽 끝에 그려졌다가 넘김이 끝나면 제자리로 돌아오는 것처럼 보입니다.
   원래 그리기 함수를 실행한 뒤, 빠진 거리만큼 위치를 바로잡아 줍니다. */
function fixHardPageBug() {
  const proto = Object.getPrototypeOf(pageFlip.getPage(0));
  if (!proto || typeof proto.drawHard !== 'function' || proto.drawHardFixed) return;

  const originalDrawHard = proto.drawHard;
  proto.drawHard = function (commonStyle = '') {
    originalDrawHard.call(this, commonStyle);
    if (this.orientation === 0) {   // 0 = 왼쪽 면
      const left = this.render.getRect().left;
      this.element.style.transform =
        `translate3d(${left}px, 0, 0) rotateY(${this.state.hardDrawingAngle}deg)`;
    }
  };
  proto.drawHardFixed = true;
}


/* ---------- 4. 하단 페이지 번호 / 버튼 상태 갱신 ---------- */
// 지금 화면에 보이는 페이지 번호들 (펼침면이면 2개)
function visiblePages() {
  const idx   = pageFlip.getCurrentPageIndex();
  const total = pageFlip.getPageCount();

  if (pageFlip.getOrientation() === 'portrait' || idx === 0) return [idx + 1];

  // 두 쪽 펼침: 표지 다음부터 [2,3] [4,5] [6,7] ... 짝을 이룸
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

  // 썸네일 패널에서 현재 페이지 강조
  thumbsList.querySelectorAll('button').forEach((btn) => {
    btn.classList.toggle('is-current', shown.includes(Number(btn.dataset.page)));
  });

  try { history.replaceState(null, '', '#' + shown[0]); } catch (e) { /* 일부 환경에서는 무시 */ }
  updateCoverShift();
}


/* ---------- 4-1. 표지가 화면 가운데 오도록 책 위치 조정 ----------
   두 쪽 펼침 화면에서 표지(1페이지)는 원래 오른쪽 절반에만 그려져 책이 한쪽으로 치우쳐 보입니다.
   그래서 표지만 보일 때는 책을 반 페이지만큼 왼쪽으로 옮겨 가운데에 두고,
   표지를 넘기기 시작하면 부드럽게 원래 자리로 미끄러지며 펼쳐지게 합니다.
   (마지막 페이지가 왼쪽에 혼자 남는 경우도 같은 방식으로 오른쪽으로 옮겨 가운데 정렬) */
let isTurning = false;

function updateCoverShift() {
  if (!pageFlip) return;
  const holder = document.querySelector('.book-holder');
  let shift = 0;

  if (pageFlip.getOrientation() === 'landscape' && !isTurning) {
    const shown = visiblePages();
    const pageWidth = pageFlip.getBoundsRect().pageWidth;
    const total = pageFlip.getPageCount();

    if (shown.length === 1 && shown[0] === 1) shift = -pageWidth / 2;          // 앞표지만 보일 때
    else if (shown.length === 1 && shown[0] === total) shift = pageWidth / 2;  // 마지막 쪽만 보일 때
  }
  holder.style.transform = shift ? `translateX(${shift}px)` : '';
}


/* ---------- 5. 버튼 / 키보드 연결 ---------- */
function bindControls() {
  const next = () => pageFlip && pageFlip.flipNext();
  const prev = () => pageFlip && pageFlip.flipPrev();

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

  // 키보드 ← → Home End
  document.addEventListener('keydown', (e) => {
    if (e.target === pageInput) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') next();
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') prev();
    else if (e.key === 'Home') goToPage(1);
    else if (e.key === 'End') goToPage(PAGES.length);
    else if (e.key === 'Escape') toggleThumbs(false);
  });

  // 전체화면
  $('btnFullscreen').addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  });

  // 목차(썸네일) 패널
  $('btnThumbs').addEventListener('click', () => toggleThumbs());
  $('btnThumbsClose').addEventListener('click', () => toggleThumbs(false));
}


/* ---------- 6. 목차(전체 페이지 썸네일) 패널 ---------- */
function buildThumbs() {
  PAGES.forEach((src, i) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.page = i + 1;
    btn.innerHTML = `<img src="${src}" alt="" loading="lazy">${i + 1}`;
    btn.addEventListener('click', () => {
      toggleThumbs(false);
      goToPage(i + 1);
    });
    li.appendChild(btn);
    thumbsList.appendChild(li);
  });
}

function toggleThumbs(force) {
  const panel = $('thumbsPanel');
  panel.hidden = force === undefined ? !panel.hidden : !force;
}


/* ---------- 7. 좌표 찾기 모드 (DEBUG_HOTSPOTS = true 일 때만) ---------- */
function enableCoordinateFinder() {
  const badge = $('coordBadge');
  badge.hidden = false;
  badge.textContent = '페이지 위에 마우스를 올려보세요';

  bookEl.addEventListener('mousemove', (e) => {
    const inner = e.target.closest('.page-inner');
    if (!inner) return;
    const rect = inner.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    badge.textContent = `${inner.dataset.page}페이지  left: ${x.toFixed(1)}  top: ${y.toFixed(1)}`;
  });
}


/* ---------- 8. 처음 이미지들을 미리 불러온 뒤 책 시작 ---------- */
function preload(srcList) {
  return Promise.all(srcList.map((src) => new Promise((resolve) => {
    const img = new Image();
    img.onload = img.onerror = resolve;   // 실패해도 멈추지 않고 진행
    img.src = src;
  })));
}

buildPages();
buildThumbs();
bindControls();

// 앞쪽 3장만 먼저 불러오고 바로 보여줌 (나머지는 넘기는 동안 불러옴)
preload(PAGES.slice(0, 3)).then(() => {
  initFlipbook();
  $('loader').classList.add('is-hidden');
});
