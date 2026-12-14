/* ==========================================================================
   AI WORKS — content data (single source of truth for the #/ai-creator page)

   Everything shown on the AI WORKS page is rendered from this object:
   titles, descriptions, roles, tools, 구분, video paths, posters, detail text.

   HOW TO EDIT
   - Text in [대괄호] is a PLACEHOLDER that has not been filled in yet.
     It is shown in a muted colour on the page. Replace it with real content.
   - Swap the representative work of a group : move it to the front of
     that group's list in `groups`.
   - Swap a video           : edit `src` (path under /videos) of that entry.
   - Add an Instagram reel without a file : { title, ig: "<id from https://www.instagram.com/reel/<id>/>", views, likes }
   - Swap a thumbnail       : replace the jpg in /videos/posters/ or edit
     `poster`. Keep `w` / `h` equal to the real video pixel size, they set
     the playback aspect ratio.
   - Add a project          : add an object to `projects` and its id to the
     `projects` list of a group.
   - Optional detail block  : add `comparison: { before: {src,poster,w,h},
     after: {src,poster,w,h} }` to a project to show 초기 결과 / 개선 결과.
   ========================================================================== */
window.AI_WORKS = {

    /* [1] page header */
    title: "AI WORKS",
    intro: "생성형 AI를 활용한 이미지 및 영상 콘텐츠를 기획하고 제작하였습니다. 브랜드와 제품을 새로운 시각으로 표현하는 비주얼 작업부터 캐릭터 IP 개발, 스토리텔링 콘텐츠까지 다양한 프로젝트를 진행하며, 기획과 제작 전반을 아우르는 작업을 진행할 수 있습니다.",

    /* CONTENT PERFORMANCE block (shown under OUTPUT on groups that have a `performance` object).
       Title / lead are shared; `stats` and `links` are set per account on the group.
       Per-video `views` are Instagram reel counts read on 2026-12-12 (Instagram rounds large
       values, e.g. "4.4만"); likes are not stored, the Instagram embed shows them live.
       Account totals = sum of all reel views of that account on 2026-12-12:
         UNKL 75 reels ~127,700 -> "125,000+"   |   Beom Doryeong 26 reels ~152,400 -> "150,000+"
       (rounded down with a margin for Instagram's rounding).
       Videos with 10,000+ views are always included in OUTPUT. */
    performance: {
        title: "CONTENT PERFORMANCE",
        lead: "실제 콘텐츠 운영 및 성과 분석"
    },
    /* [2][3][4] page groups, shown left to right (order = display order).
       Each group shows ONE representative work; "Read More" opens a page with all of them
       (#/ai-creator/more/<key>).
       - `title` / `tagline` / `desc`: group heading, one-line subtitle, paragraph
       - `projects` (project ids) or `series` / `videos`: works, played in place
         (first = representative)
       To change the representative work, move its id/video to the front. */
    groups: [
        {
            key: "beomdoryeong",
            readMore: {   /* content of the Read More page card */
                title: "BEOM DORYEONG",
                fill: "B04",
                highlight: { stat: "계정 릴스 합산 15만 회 이상", note: "계정 전체 릴스를 합산한 자체 집계입니다. 아래 OUTPUT의 6편은 그중 조회수가 높은 대표작입니다.", reel: "DfV7P55TyPE", caption: "대표 릴스 — 맷돌", goto: "aib-performance", gotoLabel: "이 계정의 성과 분석 화면 보기" },
                subtitle: "조선 호랑이 캐릭터 IP 애니메이션",
                category: "CHARACTER IP",
                year: "2026",
                plan: "근엄한 호랑이의 모습과 허당스러운 행동 사이의 반전을 컨셉으로 기획한 캐릭터 IP 프로젝트입니다. 조선시대 세계관을 바탕으로 일상 속 작은 사건을 짧고 유쾌한 애니메이션으로 제작했습니다.",
                tools: "ChatGPT / Claude / Runway (Seedance 2.5)",
                links: [
                    { label: "Instagram", url: "https://www.instagram.com/beomdoryeong/" }
                ]
            },
            performance: {   /* CONTENT PERFORMANCE of this account only */
                stats: [
                    { value: "150,000+", label: "범도령 계정 총 조회수 (릴스 합산)" },
                    { value: "Organic", label: "광고비 없이 자연 유입 중심 운영" }
                ],
                links: [{ label: "범도령", url: "https://www.instagram.com/beomdoryeong/reels/" }]
            },
            cover: { title: "맷돌", src: "videos/beom-millstone.mp4", poster: "videos/posters/beom-cover.jpg", w: 720, h: 1280, still: true },   /* thumbnail on the main AI WORKS page */
            label: "범도령",
            title: "범도령",
            videos: [
                { title: "맷돌", ig: "DfV7P55TyPE", views: "4.4만" },
                { title: "활쏘기", ig: "Df4lHjDNBaL", views: "3.1만" },
                { title: "소 끌기", ig: "DgfXNuuBU77", views: "1.5만" },
                { title: "줄다리기", ig: "DgSfhFFt0NU", views: "5,495" },
                { title: "말타기", ig: "DfqjckiN6ms", views: "4,405" },
                { title: "대장간", ig: "DfBV3QzTv1s", views: "4,344" }
            ]
        },
        {
            key: "unkl",
            readMore: {   /* content of the Read More page card */
                title: "UNKL&ANTY",
                fill: "C14",
                highlight: { stat: "계정 릴스 합산 12.5만 회 이상", note: "서로 다른 두 캐릭터의 관계와 예상치 못한 반전에 집중한 시리즈입니다. 조회수는 인스타그램 릴스 자체 집계이며 틱톡은 합산하지 않았습니다." },
                subtitle: "오리지널 캐릭터 애니메이션",
                category: "CHARACTER IP",
                year: "2026",
                plan: "서로 다른 개성을 가진 두 캐릭터의 엉뚱한 일상을 담은 코미디 애니메이션입니다. 짧은 영상 안에 상황 설정과 예상치 못한 반전을 구성하고, 과장된 움직임으로 캐릭터의 매력을 표현했습니다.",
                tools: "ChatGPT / Claude / ComfyUI (Minimax)",
                links: [
                    { label: "Instagram", url: "https://www.instagram.com/unkl.ush/" },
                    { label: "TikTok", url: "https://www.tiktok.com/@unkl.ush" }
                ]
            },
            performance: {   /* CONTENT PERFORMANCE of this account only */
                stats: [
                    { value: "125,000+", label: "UNKL 계정 총 조회수 (릴스 합산)" },
                    { value: "Organic", label: "광고비 없이 자연 유입 중심 운영" }
                ],
                links: [{ label: "UNKL", url: "https://www.instagram.com/unkl.ush/reels/" }]
            },
            cover: { title: "HOLD ON TIGHT!", src: "videos/unkl-ep02.mp4", poster: "videos/posters/unkl-cover.jpg", w: 864, h: 1536, still: true },   /* thumbnail on the main AI WORKS page */
            label: "UNKL&ANTY",
            title: "UNKL&ANTY",
            videos: [
                { title: "HOLD ON TIGHT!", ig: "DfcIcjPPo56", views: "2.6만" },
                { title: "BELLY NOT INCLUDED", ig: "DfW-216PppW", views: "2.3만" },
                { title: "GIVE IT BACK!", ig: "DgfZHMHvL3G", views: "1.7만" },
                { title: "ALMOST MADE IT!", ig: "DfhSAaXPUWT", views: "1.2만" },
                { title: "SNACKS GONE WILD!", ig: "Df2M6FrP8yX", views: "1.1만" },
                { title: "BUBBLE TROUBLE!", ig: "DgaPki6vaan", views: "5,842" }
            ]
        },
        {
            key: "concept-works",
            aliases: ["joseon-archive", "ai-experiments", "what-if", "stock", "experiments"],   /* old addresses that now open this page */
            readMore: {   /* content of the Read More page card */
                title: "CONCEPT WORKS",
                fill: "C15",
                picks: [
                    { series: "WHAT IF..?", title: "한국타이어 X 나침반", src: "videos/Reels2.mp4", poster: "videos/posters/Reels2.jpg", w: 862, h: 1076 },
                    { series: "MONEY TALK", title: "쏟아지는 금화", src: "videos/Final.mp4", poster: "videos/posters/Final.jpg", w: 720, h: 1280 },
                    { series: "JOSEON", title: "다음 축제에는 오시겠습니까?", src: "videos/gimyo-festival.mp4", poster: "videos/posters/gimyo-festival.jpg", w: 1080, h: 1920 }
                ],
                subtitle: "Concept & Visual Exploration",
                category: "VISUAL EXPERIMENT",
                year: "2026",
                planLabel: "PROJECT OVERVIEW",
                plan: [
                    "현실과 상상의 경계를 넘어 다양한 아이디어를 콘텐츠로 구현하는 개인 크리에이티브 프로젝트입니다.",
                    "생성형 AI를 활용하여 새로운 콘텐츠 콘셉트를 발굴하고, 다양한 비주얼 스타일과 스토리텔링 방식을 실험합니다."
                ]
            },
            /* main-page card: still image only (replace videos/posters/concept-works-cover.jpg to change it) */
            cover: { title: "CONCEPT WORKS — 한국타이어 X 나침반", poster: "videos/posters/Reels2.jpg", w: 862, h: 1076, still: true },
            label: "CONCEPT WORKS",
            title: "CONCEPT WORKS",
            /* SERIES: add a new experiment by appending one object here (title, tagline, plan, note + projects/videos).
               Its works are listed under its own heading on the same page - no new page needed. */
            subgroups: [
                {
                    title: "WHAT IF..?",
                    tagline: "현실에 없는 조합, 상상에서 시작된 광고",
                    plan: "실제로 존재하지 않는 브랜드와 제품의 조합을 상상하고, 이를 가상의 제품 및 광고 콘텐츠로 구현하는 크리에이티브 프로젝트입니다.",
                    note: "실제 브랜드의 공식 협업이나 광고가 아닌 개인 창작 프로젝트입니다.",
                    projects: ["product-concept-featured", "product-concept-01", "material-motion", "new-scene", "product-concept-02"]
                },
                {
                    title: "MONEY TALK",
                    plan: "주식과 금융을 소재로, 친숙하고 직관적인 비주얼 콘텐츠로 제작하였습니다. 금융 관련 메시지를 그래픽과 모션으로 표현하며, 생성형 AI를 활용한 광고형 콘텐츠의 가능성을 탐색했습니다.",
                    videos: [
                        { title: "쏟아지는 금화", src: "videos/Final.mp4",             poster: "videos/posters/Final.jpg",             w: 720,  h: 1280 },
                        { title: "상승하는 코인", src: "videos/Final_2.mp4",           poster: "videos/posters/Final_2.jpg",           w: 720,  h: 1280 },
                        { title: "동전으로 쌓은 도시", src: "videos/finance-gold-coin.mp4", poster: "videos/posters/finance-gold-coin.jpg", w: 1080, h: 1920 },
                        { title: "미래로 향하는 거리", src: "videos/finance-premium.mp4",   poster: "videos/posters/finance-premium.jpg",   w: 1080, h: 1920 }
                    ]
                },
                {
                    title: "JOSEON",
                    tagline: "조선시대 상상 콘텐츠",
                    plan: "현대의 제품과 문화를 조선시대에 적용한다는 상상에서 출발한 AI 숏폼입니다. 전통적인 소재와 시대적 배경을 활용해 익숙한 아이디어를 색다른 비주얼과 움직임으로 구현했습니다.",
                    videos: [
                        { title: "다음 축제에는 오시겠습니까?", src: "videos/gimyo-festival.mp4", poster: "videos/posters/gimyo-festival.jpg", w: 1080, h: 1920 },
                        { title: "조선의 기묘한 숨바꼭질", src: "videos/hide-and-seek.mp4", poster: "videos/posters/hide-and-seek.jpg", w: 1080, h: 1920 },
                        { title: "조선에서 종 치는 법", src: "videos/joseon-bell.mp4", poster: "videos/posters/joseon-bell.jpg?v=2", w: 720, h: 1280 },
                        { title: "조선시대 도미노", src: "videos/joseon-domino.mp4", poster: "videos/posters/joseon-domino.jpg?v=2", w: 720, h: 1280 },
                        { title: "조선시대 로켓배송", src: "videos/joseon-rocket.mp4", poster: "videos/posters/joseon-rocket.jpg?v=2", w: 1080, h: 1920 },
                        { title: "조선에서 약과 사는 법", src: "videos/joseon-vending.mp4", poster: "videos/posters/joseon-vending.jpg?v=2", w: 1080, h: 1920 }
                    ]
                }
            ]
        }
    ],

    /* AI BUILDER: its own sidebar page (#/ai-builder). Screens are in cases/ai-builder/
       The page introduces the programs built for day-to-day content work: for each program
       a short intro, key functions, real screens, how it is used, and what it produced.
       To add a program: append one object to `tools` (status "구현" or "개발 중"). Empty parts are not shown. */
    builderPage: {
        title: "AI BUILDER",
        fill: "C16",
        subtitle: "AI Workflow & Automation",
        intro: "콘텐츠 기획, 제작, 분석 등 실무 과정에서 발생하는 반복적인 업무를 줄이고, 보다 빠르고 편리하게 작업할 수 있도록 AI 기반 업무 자동화 프로그램을 직접 개발하고 활용합니다.",
        hub: {
            name: "AI 팀 업무 관리",
            label: "MAIN HUB",
            lead: "AI 팀원에게 일을 맡기듯 업무별 프로그램을 열고 오갈 수 있는 메인 허브입니다.",
            points: ["사무실 화면에서 팀원을 골라 업무 맡기기", "기획 · 디자인 · 영상 · 분석팀으로 나눈 프로그램 구성", "포스터 결과를 영상 제작의 시작 이미지로 바로 전달"],
            shots: [
                { src: "cases/ai-builder/screens/hub.jpg?v=1214", w: 1484, h: 861, alt: "AI 팀 업무 관리 메인 허브 화면" }
            ]
        },
        tools: [
            {
                name: "콘텐츠 전략 기획", app: "StrategyStudio", status: "구현", anchor: "aib-plan", short: "기획", caseLabel: "사례 — Genesis X Convertible Concept 브랜드 필름 기획",
                lead: "브랜드와 제품 정보를 입력해 콘텐츠 기획안을 뽑고, 그 기획안으로 스토리보드 이미지까지 바로 뽑을 수 있습니다.",
                uses: ["브랜드 · 제품 정보 기반 기획안 작성", "타깃 인사이트와 핵심 메시지 정리", "컷별 스토리보드 이미지 바로 생성"],
                shots: [
                    { src: "cases/ai-builder/screens/strategy.jpg?v=1214c", w: 1920, h: 1009, alt: "Genesis X Convertible Concept 브랜드 필름 기획안 화면" }
                ],
                steps: ["브랜드 정보와 전략 유형을 입력합니다.", "‘콘텐츠 기획’을 눌러 기획안 카드를 만듭니다.", "프레임 비율과 컷 수를 정하고 ‘컷별 이미지 만들기’로 스토리보드 이미지를 뽑습니다."],
                outputs: [
                    { src: "cases/ai-builder/outputs/storyboard-genesis.jpg", w: 1936, h: 1464, alt: "Genesis X Convertible Concept 기획안으로 만든 컷별 스토리보드 이미지" }
                ],
                outputsLabel: "스토리보드",
                natural: true
            },
            {
                name: "포스터 디자인 자동화", app: "PosterStudio · KEY VISUAL 제작", status: "구현", anchor: "aib-poster", short: "포스터", caseLabel: "사례 — 녹두 클렌징폼 개인 콘셉트 (제품 사진 → 포스터)",
                lead: "제품 이미지를 바탕으로 원하는 무드의 광고 포스터를 제작할 수 있습니다.",
                uses: ["제품 · 레퍼런스 기반 비주얼 제작", "광고 키비주얼 및 포스터 생성", "카피 및 타이포그래피 적용"],
                shots: [
                    { src: "cases/ai-builder/screens/poster-save.jpg?v=1214e", w: 1484, h: 861, alt: "녹두 클렌징폼 세안 이미지를 만든 KEY VISUAL 화면" }
                ],
                steps: ["제품 이미지와 배경 무드를 넣고 ‘포스터 생성’을 누릅니다.", "만들어진 시안 중 하나를 고르고 카피를 올립니다.", "‘확인 · 저장’에서 인쇄 크기로 내보내거나 영상 제작으로 보냅니다."],
                outputs: [
                    { src: "cases/ai-builder/outputs/design-10.webp", w: 1333, h: 2000, alt: "녹두 클렌징폼 세안 모델 콘셉트 이미지" },
                    { src: "cases/ai-builder/outputs/design-01.webp", w: 1350, h: 2000, alt: "무지개와 구름 배경의 튜브 제품 포스터" },
                    { src: "cases/ai-builder/outputs/design-02.webp", w: 1350, h: 2000, alt: "얼음과 물방울을 활용한 튜브 제품 포스터" },
                    { src: "cases/ai-builder/outputs/design-03.webp", w: 1351, h: 2000, alt: "창가에서 튜브 제품을 손에 든 연출 컷" },
                    { src: "cases/ai-builder/outputs/design-04.webp", w: 1350, h: 2000, alt: "베이지 톤 크림 모델 컷" },
                    { src: "cases/ai-builder/outputs/design-05.webp", w: 1350, h: 2000, alt: "눈밭 위 펌프 용기 연출 컷" },
                    { src: "cases/ai-builder/outputs/design-06.webp", w: 1350, h: 2000, alt: "물방울과 블루 배경의 튜브 제품 포스터" },
                    { src: "cases/ai-builder/outputs/design-07.webp", w: 1350, h: 2000, alt: "파스텔 톤 크림 모델 컷" },
                    { src: "cases/ai-builder/outputs/design-08.webp", w: 1350, h: 2000, alt: "블루 톤 크림 모델 컷" }
                ]
            },
            {
                name: "영상 제작", app: "VideoStudio", status: "구현", anchor: "aib-video", short: "영상", caseLabel: "사례 — 녹두 클렌징폼 개인 콘셉트 (포스터를 첫 프레임으로 영상 제작)",
                lead: "위에서 제작한 디자인을 바탕으로 바로 영상까지 제작할 수 있습니다.",
                uses: ["시작 · 끝 이미지 기반 영상 생성", "레퍼런스 이미지를 활용한 장면 연출", "AI 영상 생성 프롬프트 작성"],
                shots: [
                    { src: "cases/ai-builder/screens/video-work.jpg?v=1214e", w: 1920, h: 1009, alt: "같은 이미지로 만든 영상을 재생 중인 VideoStudio 화면" }
                ],
                steps: ["포스터 결과나 제품 이미지를 시작 이미지로 넣습니다.", "원하는 움직임을 짧게 적고 AI 프롬프트를 확인합니다.", "영상 설정과 크레딧을 확인한 뒤 영상을 만들어 재생하고 저장합니다."],
                outputs: [
                    { video: true, src: "cases/ai-builder/videos/video-09.mp4", poster: "cases/ai-builder/videos/video-09.jpg", w: 720, h: 1280, title: "녹두 클렌징폼 세안 콘셉트 영상" },
                    { video: true, src: "cases/ai-builder/videos/video-01.mp4", poster: "cases/ai-builder/videos/video-01.jpg", w: 720, h: 1280, title: "구름과 비눗방울 배경의 크림 용기 영상" },
                    { video: true, src: "cases/ai-builder/videos/video-02.mp4", poster: "cases/ai-builder/videos/video-02.jpg", w: 720, h: 1280, title: "블루 톤 공간의 크림 모델 영상" },
                    { video: true, src: "cases/ai-builder/videos/video-03.mp4", poster: "cases/ai-builder/videos/video-03.jpg", w: 720, h: 1280, title: "파스텔 톤 크림 모델 영상" },
                    { video: true, src: "cases/ai-builder/videos/video-04.mp4", poster: "cases/ai-builder/videos/video-04.jpg", w: 720, h: 1280, title: "눈밭 위 펌프 용기 영상" },
                    { video: true, src: "cases/ai-builder/videos/video-05.mp4", poster: "cases/ai-builder/videos/video-05.jpg", w: 720, h: 1280, title: "크리스마스 선물을 여는 모델과 크림 질감 영상" },
                    { video: true, src: "cases/ai-builder/videos/video-07.mp4", poster: "cases/ai-builder/videos/video-07.jpg", w: 720, h: 1280, title: "선물 썰매를 끄는 아기 순록 영상" },
                    { video: true, wide: true, src: "cases/ai-builder/videos/brand-film.mp4", poster: "cases/ai-builder/videos/brand-film.jpg", w: 1920, h: 1080, title: "LUNÉVE 브랜드 필름" },
                    { video: true, wide: true, src: "cases/ai-builder/videos/video-06.mp4", poster: "cases/ai-builder/videos/video-06.jpg", w: 1280, h: 720, title: "레드 톤 배경의 모델 필름" }
                ]
            },
            {
                name: "콘텐츠 성과 분석 및 최적화", app: "PerformanceStudio", status: "구현", anchor: "aib-performance", short: "분석", caseLabel: "사례 — 범도령 계정 데이터 분석 화면", backLabel: "범도령 작업 보기", backHref: "#/ai-creator/more/beomdoryeong", fill: "B05 B06",
                lead: "콘텐츠 성과 데이터를 가져오면 AI 코치가 다음 콘텐츠의 개선 방향을 제안합니다.",
                uses: ["인스타그램 · 파일로 성과 데이터 가져오기", "AI 코치의 개선 방향과 실험 제안", "콘텐츠별 성과 요약 · 비교 · 보고서"],
                shots: [
                    { src: "cases/ai-builder/screens/performance-1-upload.jpg?v=1214", w: 1484, h: 861, alt: "성과 데이터 올리기 화면", caption: "① 올리기 — 인스타그램 가져오기, CSV · 엑셀 · 성과 캡처" },
                    { src: "cases/ai-builder/screens/performance-2-coach.jpg?v=1214", w: 1484, h: 861, alt: "AI 코치의 개선 제안 화면", caption: "② AI 코치 — 진행 중인 실험과 다음 게시물 개선점" },
                    { src: "cases/ai-builder/screens/performance-3-numbers.jpg?v=1214", w: 1484, h: 861, alt: "전체 성과 요약 화면", caption: "③ 숫자 보기 — 전체 성과 요약과 상위 콘텐츠" }
                ],
                steps: ["인스타그램에서 가져오거나 성과 파일 · 캡처를 올립니다.", "‘AI 코치’에서 다음 게시물에 적용할 개선점과 실험을 확인합니다.", "‘숫자 보기’에서 요약, 콘텐츠 상세, 비교, 보고서를 확인합니다."]
            }
        ]
    },

    /* shared placeholder text (kept in one place so every project stays consistent) */
    placeholders: {
        role:   "[본인 담당 범위 입력]",
        tools:  "[사용 도구 입력]",
        kind:   "[개인 컨셉 / 클라이언트 작업 입력]",
        intent: "[이 프로젝트에서 전달하려던 메시지와 연출 방향을 입력할 예정입니다.]",
        issue:  "[초기 결과의 문제, 수정한 방법, 최종 결과의 차이를 입력할 예정입니다.]"
    },

    /* labels used in project detail view */
    labels: {
        category: "카테고리",
        kind: "구분",
        role: "역할",
        tools: "도구",
        intent: "기획 의도",
        process: "제작 과정",
        issue: "문제와 개선",
        series: "SERIES",
        back: "← AI WORKS",
        play: "영상 재생"
    },

    /* [3][4][5] projects. `videos` is the finished work (series have several). */
    projects: {

        /* ---- temporary featured work = first BRAND CONTENT video (videos/reels.mp4) ---- */
        "product-concept-featured": {
            title: "GUCCI X 마우스",
            summary: "익숙한 제품을 새로운 소재와 공간으로 재해석한 컨셉 영상입니다. 제품의 특징이 짧은 장면 안에서 드러나도록 구성했습니다.",
            category: "WHAT IF..?",
            kind: "[개인 컨셉 / 클라이언트 작업 입력]",
            role: "[본인 담당 범위 입력]",
            tools: "[사용 도구 입력]",
            videos: [
                { title: "GUCCI X 마우스", src: "videos/reels.mp4", poster: "videos/posters/reels.jpg", w: 1080, h: 1920 }
            ]
        },

        /* ---- BRAND CONTENT → product-based cards (titles are temporary) ---- */
        "product-concept-01": {
            title: "한국타이어 X 나침반",
            summary: "제품의 형태와 질감을 중심으로 구성한 AI 비주얼 실험.",
            category: "WHAT IF..?",
            videos: [
                { title: "한국타이어 X 나침반", src: "videos/Reels2.mp4", poster: "videos/posters/Reels2.jpg", w: 862, h: 1076 }
            ]
        },
        "material-motion": {
            title: "HERMÈS X 스탠드 조명",
            summary: "제품의 형태와 질감을 중심으로 구성한 AI 비주얼 실험.",
            category: "WHAT IF..?",
            videos: [
                { title: "HERMÈS X 스탠드 조명", src: "videos/Stand.mp4", poster: "videos/posters/Stand.jpg", w: 1080, h: 1350 }
            ]
        },
        "new-scene": {
            title: "TABASCO X 소화기",
            summary: "제품의 형태와 질감을 중심으로 구성한 AI 비주얼 실험.",
            category: "WHAT IF..?",
            videos: [
                { title: "TABASCO X 소화기", src: "videos/TABASCO.mp4", poster: "videos/posters/TABASCO.jpg", w: 1080, h: 1920 }
            ]
        },
        /* 4th remaining BRAND video — title is a neutral temporary one */
        "product-concept-02": {
            title: "PORSCHE X 전동 드릴",
            summary: "제품의 형태와 질감을 중심으로 구성한 AI 비주얼 실험.",
            category: "WHAT IF..?",
            videos: [
                { title: "PORSCHE X 전동 드릴", src: "videos/PORSHE.mp4", poster: "videos/posters/PORSHE.jpg", w: 1080, h: 1916 }
            ]
        }
    },

    /* [5] detail-view defaults applied to every project that does not override them.
       Per project you may add: kind, role, tools, intent, process (array), issue, comparison. */
    detailDefaults: {
        /* process steps are rendered in order, joined with arrows */
        process: ["컨셉 설정", "기준 이미지 제작", "영상 생성", "편집 및 사운드"]
    }
};
