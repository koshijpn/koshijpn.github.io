// Strings for the portfolio sections added in December 2026.
// Every key must exist in all eight languages; scripts/check_i18n.mjs verifies this in CI.
const portfolioTranslations = {
  en: {
    "hero.statLanguages":"Interface languages","projects.approvedOnly":"Of the public repositories on GitHub, only those chosen for this site are shown.","github.approvedRepos":"Featured repositories",
    "status.private":"Private",
    "evidence.title":"Engineering Evidence","evidence.intro":"Current state, fixes and test results are shown separately. Only sites confirmed to respond in production are marked Production.","evidence.portfolio":"This GitHub Pages site, with multiple languages, search metadata, the GitHub API and contact routes.","evidence.contactPaused":"Site live / contact form paused","evidence.auditPass":"Automated site audit passed",
    "studies.title":"More Case Studies","studies.intro":"Scope and technology for client work and public prototypes.","studies.failures":"Failure and fix records","studies.articles":"Technical articles",
    "focus.title":"Technical focus","focus.frontend":"HTML, CSS, Vanilla JavaScript, React, Svelte, Tailwind CSS","focus.backend":"PHP, Node.js, Python, REST APIs","focus.offline":"Service Worker, IndexedDB, Local Storage","focus.workflow":"Build-free static sites, automation, AI-assisted development","focus.links":"See the evidence","focus.now":"What I am doing now","focus.uses":"Development setup","footer.failures":"Failure records"
  },
  ja: {
    "hero.statLanguages":"対応言語","projects.approvedOnly":"GitHubで公開しているもののうち、掲載を決めたリポジトリだけを表示します。","github.approvedRepos":"掲載リポジトリ",
    "status.private":"非公開",
    "evidence.title":"開発の根拠","evidence.intro":"現在の状態、修正内容、検証結果を分けて示します。Productionは、本番の応答を確認できたものだけです。","evidence.portfolio":"多言語、検索対応、GitHub API、問い合わせ導線を持つ、このGitHub Pagesサイト。","evidence.contactPaused":"サイト公開中／フォームは休止中","evidence.auditPass":"サイト自動検査に合格",
    "studies.title":"その他のケーススタディ","studies.intro":"クライアント案件と公開プロトタイプの担当範囲・技術構成を紹介します。","studies.failures":"失敗と修正の記録","studies.articles":"技術記事",
    "focus.title":"主な技術領域","focus.frontend":"HTML、CSS、Vanilla JavaScript、React、Svelte、Tailwind CSS","focus.backend":"PHP、Node.js、Python、REST API","focus.offline":"Service Worker、IndexedDB、Local Storage","focus.workflow":"ビルド不要の静的サイト、自動化、AI支援開発","focus.links":"実績を確認する","focus.now":"現在の活動","focus.uses":"開発・制作環境","footer.failures":"失敗の記録"
  },
  "zh-TW": {
    "hero.statLanguages":"支援語言","projects.approvedOnly":"僅顯示GitHub公開內容中決定刊登的儲存庫。","github.approvedRepos":"刊登的儲存庫",
    "status.private":"未公開",
    "evidence.title":"開發依據","evidence.intro":"分別呈現目前狀態、修正內容與驗證結果。只有確認正式環境可回應的項目才標示Production。","evidence.portfolio":"具備多語言、搜尋資訊、GitHub API與聯絡途徑的本GitHub Pages網站。","evidence.contactPaused":"網站公開中／表單暫停","evidence.auditPass":"網站自動檢查通過",
    "studies.title":"其他案例研究","studies.intro":"介紹客戶專案與公開原型的負責範圍及技術架構。","studies.failures":"失敗與修正紀錄","studies.articles":"技術文章",
    "focus.title":"主要技術領域","focus.frontend":"HTML、CSS、Vanilla JavaScript、React、Svelte、Tailwind CSS","focus.backend":"PHP、Node.js、Python、REST API","focus.offline":"Service Worker、IndexedDB、Local Storage","focus.workflow":"免建置靜態網站、自動化、AI輔助開發","focus.links":"查看實績","focus.now":"目前活動","focus.uses":"開發與製作環境","footer.failures":"失敗紀錄"
  },
  "zh-CN": {
    "hero.statLanguages":"支持语言","projects.approvedOnly":"仅显示GitHub公开内容中决定展示的仓库。","github.approvedRepos":"展示的仓库",
    "status.private":"未公开",
    "evidence.title":"开发依据","evidence.intro":"分别展示当前状态、修复内容与验证结果。只有确认正式环境可响应的项目才标示Production。","evidence.portfolio":"具备多语言、搜索信息、GitHub API与联系途径的本GitHub Pages网站。","evidence.contactPaused":"网站公开中／表单暂停","evidence.auditPass":"网站自动检查通过",
    "studies.title":"其他案例研究","studies.intro":"介绍客户项目与公开原型的负责范围及技术架构。","studies.failures":"失败与修复记录","studies.articles":"技术文章",
    "focus.title":"主要技术领域","focus.frontend":"HTML、CSS、Vanilla JavaScript、React、Svelte、Tailwind CSS","focus.backend":"PHP、Node.js、Python、REST API","focus.offline":"Service Worker、IndexedDB、Local Storage","focus.workflow":"免构建静态网站、自动化、AI辅助开发","focus.links":"查看实绩","focus.now":"目前活动","focus.uses":"开发与制作环境","footer.failures":"失败记录"
  },
  ko: {
    "hero.statLanguages":"지원 언어","projects.approvedOnly":"GitHub에 공개된 저장소 중 게재하기로 정한 것만 표시합니다.","github.approvedRepos":"게재 저장소",
    "status.private":"비공개",
    "evidence.title":"개발 근거","evidence.intro":"현재 상태, 수정 내용, 검증 결과를 나누어 보여 줍니다. 실제 운영 응답을 확인한 항목만 Production으로 표시합니다.","evidence.portfolio":"다국어, 검색 정보, GitHub API, 문의 경로를 갖춘 이 GitHub Pages 사이트입니다.","evidence.contactPaused":"사이트 운영 중 / 문의 양식 중지","evidence.auditPass":"사이트 자동 검사 통과",
    "studies.title":"다른 사례 연구","studies.intro":"고객 작업과 공개 프로토타입의 담당 범위와 기술 구성을 소개합니다.","studies.failures":"실패와 수정 기록","studies.articles":"기술 글",
    "focus.title":"주요 기술 분야","focus.frontend":"HTML, CSS, Vanilla JavaScript, React, Svelte, Tailwind CSS","focus.backend":"PHP, Node.js, Python, REST API","focus.offline":"Service Worker, IndexedDB, Local Storage","focus.workflow":"빌드 없는 정적 사이트, 자동화, AI 지원 개발","focus.links":"작업 근거 보기","focus.now":"현재 활동","focus.uses":"개발·제작 환경","footer.failures":"실패 기록"
  },
  th: {
    "hero.statLanguages":"ภาษาที่รองรับ","projects.approvedOnly":"แสดงเฉพาะรีโพซิทอรีสาธารณะบน GitHub ที่เลือกให้ลงในเว็บไซต์นี้","github.approvedRepos":"รีโพซิทอรีที่แสดง",
    "status.private":"ไม่เปิดเผย",
    "evidence.title":"หลักฐานการพัฒนา","evidence.intro":"แยกแสดงสถานะปัจจุบัน สิ่งที่แก้ไข และผลการตรวจสอบ เฉพาะงานที่ยืนยันแล้วว่าใช้งานจริงได้จึงระบุว่า Production","evidence.portfolio":"เว็บไซต์ GitHub Pages นี้ รองรับหลายภาษา ข้อมูลสำหรับการค้นหา GitHub API และช่องทางติดต่อ","evidence.contactPaused":"เว็บไซต์เปิดใช้งาน / แบบฟอร์มหยุดชั่วคราว","evidence.auditPass":"ผ่านการตรวจเว็บไซต์อัตโนมัติ",
    "studies.title":"กรณีศึกษาอื่น","studies.intro":"ขอบเขตงานและเทคโนโลยีของงานลูกค้าและต้นแบบสาธารณะ","studies.failures":"บันทึกความล้มเหลวและการแก้ไข","studies.articles":"บทความเทคนิค",
    "focus.title":"ความเชี่ยวชาญหลัก","focus.frontend":"HTML, CSS, Vanilla JavaScript, React, Svelte, Tailwind CSS","focus.backend":"PHP, Node.js, Python, REST API","focus.offline":"Service Worker, IndexedDB, Local Storage","focus.workflow":"เว็บไซต์สแตติกที่ไม่ต้อง build ระบบอัตโนมัติ และการพัฒนาร่วมกับ AI","focus.links":"ดูหลักฐานผลงาน","focus.now":"กิจกรรมปัจจุบัน","focus.uses":"อุปกรณ์และเครื่องมือพัฒนา","footer.failures":"บันทึกความล้มเหลว"
  },
  vi: {
    "hero.statLanguages":"Ngôn ngữ hỗ trợ","projects.approvedOnly":"Chỉ hiển thị các kho công khai trên GitHub đã được chọn cho trang này.","github.approvedRepos":"Kho được giới thiệu",
    "status.private":"Không công khai",
    "evidence.title":"Bằng chứng kỹ thuật","evidence.intro":"Trạng thái, nội dung sửa và kết quả kiểm tra được trình bày riêng. Chỉ mục đã xác nhận phản hồi trên môi trường thật mới ghi Production.","evidence.portfolio":"Trang GitHub Pages này có đa ngôn ngữ, dữ liệu tìm kiếm, GitHub API và kênh liên hệ.","evidence.contactPaused":"Trang đang hoạt động / biểu mẫu tạm dừng","evidence.auditPass":"Đã qua kiểm tra tự động",
    "studies.title":"Nghiên cứu tình huống khác","studies.intro":"Phạm vi và công nghệ của dự án khách hàng và nguyên mẫu công khai.","studies.failures":"Ghi chép lỗi và cách sửa","studies.articles":"Bài viết kỹ thuật",
    "focus.title":"Lĩnh vực kỹ thuật","focus.frontend":"HTML, CSS, Vanilla JavaScript, React, Svelte, Tailwind CSS","focus.backend":"PHP, Node.js, Python, REST API","focus.offline":"Service Worker, IndexedDB, Local Storage","focus.workflow":"Trang tĩnh không cần build, tự động hóa, phát triển có AI hỗ trợ","focus.links":"Xem bằng chứng","focus.now":"Hoạt động hiện tại","focus.uses":"Môi trường phát triển","footer.failures":"Ghi chép lỗi"
  },
  es: {
    "hero.statLanguages":"Idiomas disponibles","projects.approvedOnly":"De los repositorios públicos de GitHub, solo se muestran los elegidos para este sitio.","github.approvedRepos":"Repositorios destacados",
    "status.private":"Privado",
    "evidence.title":"Evidencia técnica","evidence.intro":"El estado, las correcciones y las pruebas se muestran por separado. Solo se marca Production lo que se ha comprobado en producción.","evidence.portfolio":"Este sitio de GitHub Pages, con varios idiomas, datos de búsqueda, la API de GitHub y vías de contacto.","evidence.contactPaused":"Sitio activo / formulario en pausa","evidence.auditPass":"Auditoría automática superada",
    "studies.title":"Más casos de estudio","studies.intro":"Alcance y tecnología de trabajos para clientes y prototipos públicos.","studies.failures":"Registro de fallos y soluciones","studies.articles":"Artículos técnicos",
    "focus.title":"Áreas técnicas","focus.frontend":"HTML, CSS, Vanilla JavaScript, React, Svelte, Tailwind CSS","focus.backend":"PHP, Node.js, Python, API REST","focus.offline":"Service Worker, IndexedDB, Local Storage","focus.workflow":"Sitios estáticos sin compilación, automatización y desarrollo asistido por IA","focus.links":"Ver la evidencia","focus.now":"Actividad actual","focus.uses":"Entorno de desarrollo","footer.failures":"Registro de fallos"
  }
};
Object.entries(portfolioTranslations).forEach(([language, values]) => Object.assign(translations[language], values));
