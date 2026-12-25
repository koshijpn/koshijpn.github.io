// Curated work may include public repositories, confidential client work, and
// legacy sites. Only the automatic GitHub feed is restricted to public repos.
const GITHUB_USER = "koshijpn";
const GITHUB_REPOS_ENDPOINT = `https://api.github.com/users/${GITHUB_USER}/repos?type=public&sort=pushed&per_page=100`;

const featuredProjects = [
  {
    id: "corporate-wordpress", title: "Corporate Website", image: null,
    summary: "A paid corporate website delivered from planning through launch.",
    purpose: "Organize existing business information and deliver a responsive corporate website.",
    role: "Planning / Information architecture / WordPress development / Responsive implementation / Basic SEO / Launch",
    result: "Delivered the agreed corporate website scope from planning through production release.",
    currentState: "Published client project · Client and URL confidential",
    technologies: ["WordPress", "Responsive Web Design", "SEO"], status: "client",
    sourceStatus: "Private / Not publicly available", year: "Confidential",
    links: [],
    translations: {
      ja: { summary: "企画から公開まで担当した、有償の企業Webサイト制作。", purpose: "既存情報を整理し、スマートフォンに対応した企業サイトを構築すること。", role: "企画 / 情報設計 / WordPress実装 / モバイル対応 / 基本SEO / 公開", result: "合意した制作範囲に沿って、企画から本番公開まで一貫して担当。", currentState: "公開済みクライアント案件・社名とURLは非公開", sourceStatus: "Private / 一般公開なし", year: "非公開" },
      "zh-TW": { summary: "從企劃到上線全程負責的付費企業網站專案。", purpose: "整理既有企業資訊，建立支援行動裝置的企業網站。", role: "企劃 / 資訊架構 / WordPress 實作 / 行動版 / 基礎 SEO / 上線", result: "依約定範圍完成從企劃到正式上線的工作。", currentState: "已上線客戶專案・公司名稱與網址不公開", sourceStatus: "Private / 不公開", year: "不公開" }
    }
  },
  {
    id: "sleep-late-lab-legacy", title: "SLEEP LATE LAB — First Website", image: ["./img/projects/sleep-late-lab-legacy.png", 1536, 1057],
    summary: "The first SLEEP LATE LAB website, built to communicate its early business activities.",
    purpose: "Create a compact business website connected to the studio's printed identity and QR-based contact path.",
    role: "Planning / Information architecture / Design / WordPress development",
    result: "Published a minimal site presenting the studio's early leather-goods and web-development activities.",
    currentState: "Past work from 2021 · Not the current business site",
    technologies: ["WordPress", "Divi", "Responsive Web Design"], status: "legacy",
    sourceStatus: "Private / Not publicly available", year: "2021", links: [],
    translations: {
      ja: { summary: "初期の事業内容を伝えるために制作した、SLEEP LATE LABの最初のWebサイト。", purpose: "印刷物のブランド表現とQRコードの問い合わせ導線をつなぐ、簡潔な事業サイトをつくること。", role: "企画 / 情報設計 / デザイン / WordPress実装", result: "革製品とWeb開発を扱っていた初期の活動内容を、ミニマルな構成で公開。", currentState: "2021年の制作実績・現在の事業サイトとは別のもの", sourceStatus: "Private / 一般公開なし" },
      "zh-TW": { summary: "為呈現早期業務而製作的 SLEEP LATE LAB 初代網站。", purpose: "建立連結印刷品牌識別與 QR Code 聯絡流程的精簡商業網站。", role: "企劃 / 資訊架構 / 設計 / WordPress 實作", result: "以極簡架構公開早期皮革製品與網站開發業務。", currentState: "2021年的製作實績・與目前的事業網站不同", sourceStatus: "Private / 不公開" }
    }
  },
  {
    id: "next-jobs", title: "Next Jobs", image: ["./img/projects/next-jobs.png", 1080, 675],
    summary: "A SvelteKit job-listing interface connected to a PocketBase API.",
    purpose: "Make PocketBase job data easier to browse through a focused, responsive interface.",
    role: "UI design / SvelteKit front-end / PocketBase API integration",
    result: "Implemented responsive job-listing flows with a SvelteKit front-end and PocketBase endpoints.",
    currentState: "Bootcamp learning project · Prototype",
    technologies: ["SvelteKit", "Svelte", "PocketBase API"], status: "prototype",
    links: [["Frontend", "https://github.com/koshijpn/next-jobs-frontend"]],
    translations: {
      ja: { summary: "PocketBase APIと接続するSvelteKit製の求人一覧インターフェース。", purpose: "PocketBaseから取得した求人情報を、レスポンシブUIで見やすく提示します。", role: "UI設計 / SvelteKitフロントエンド / PocketBase API連携", result: "SvelteKitとPocketBase endpointsを用いて、レスポンシブな求人一覧導線を実装。", currentState: "ブートキャンプの学習課題・プロトタイプ" },
      "zh-TW": { summary: "連接 PocketBase API 的 SvelteKit 職缺列表介面。", purpose: "以響應式介面清楚呈現 PocketBase 提供的職缺資料。", role: "UI設計 / SvelteKit 前端 / PocketBase API 整合", result: "以 SvelteKit 與 PocketBase endpoints 完成響應式職缺列表流程。", currentState: "程式訓練營學習專案・原型" }
    }
  },
  {
    id: "next-ecomm", title: "Next Ecomm", image: ["./img/projects/next-ecomm.png", 1080, 675],
    summary: "A full-stack commerce prototype with separated Svelte front-end and API services.",
    purpose: "Explore product presentation, account flows, and a maintainable front-end/back-end separation.",
    role: "Planning / UI design / Full-stack implementation",
    result: "Built product, account, and navigation flows across separated application layers.",
    currentState: "Public portfolio prototype",
    technologies: ["Svelte", "JavaScript", "REST API", "Full Stack"], status: "prototype",
    links: [["Frontend", "https://github.com/koshijpn/next-ecomm-frontend"], ["Backend", "https://github.com/koshijpn/next-ecomm-backend"]],
    translations: {
      ja: { summary: "SvelteのフロントエンドとAPIを分離したフルスタックECプロトタイプ。", purpose: "商品表示やアカウント導線を検証し、保守しやすい前後分離構成を実装しました。", role: "企画 / UI設計 / フルスタック実装", result: "商品表示、アカウント、ナビゲーションの導線を前後分離構成で実装。", currentState: "公開ポートフォリオ用プロトタイプ" },
      "zh-TW": { summary: "前端與API分離的Svelte全端電商原型。", purpose: "驗證商品呈現與帳號流程，建立易於維護的前後端分離架構。", role: "企劃 / UI設計 / 全端實作", result: "以前後端分離架構完成商品、帳號與導覽流程。", currentState: "公開作品集原型" }
    }
  },
  {
    id: "developer-portfolio", title: "Developer Portfolio", image: ["./img/projects/developer-portfolio.jpg", 1265, 712],
    summary: "This multilingual, responsive portfolio for GitHub Pages.",
    purpose: "Present public development work clearly across languages without a build step.",
    role: "Information architecture / Design / Development / SEO / Release",
    result: "Published a multilingual static portfolio with curated case studies and public GitHub integration.",
    currentState: "Live on GitHub Pages",
    technologies: ["HTML", "CSS", "JavaScript", "GitHub API", "SEO"], status: "active",
    links: [["GitHub", "https://github.com/koshijpn/koshijpn.github.io"], ["Demo", "https://koshijpn.github.io/"]],
    translations: {
      ja: { summary: "GitHub Pages向けの多言語・レスポンシブ開発者ポートフォリオ。", purpose: "ビルド不要の構成で、公開開発実績を多言語で分かりやすく伝えます。", role: "情報設計 / デザイン / 実装 / SEO / 公開", result: "手動ケーススタディとPublic GitHub連携を備えた多言語静的サイトを公開。", currentState: "GitHub Pagesで公開・運用中" },
      "zh-TW": { summary: "為GitHub Pages建立的多語言響應式開發者作品集。", purpose: "以免建置流程的架構，清楚呈現多語言公開開發成果。", role: "資訊架構 / 設計 / 開發 / SEO / 發布", result: "發布具備精選案例與Public GitHub整合的多語言靜態網站。", currentState: "於GitHub Pages公開運作中" }
    }
  }
];

// Projects appear on this site only when they are listed here. A repository being
// public on GitHub is not, by itself, permission to feature it. The same list
// filters every GitHub API response in this file and in github.js.
const approvedRepositories = {
  "koshijpn.github.io": "developer-portfolio",
  "next-jobs-frontend": "next-jobs",
  "next-ecomm-frontend": "next-ecomm",
  "next-ecomm-backend": "next-ecomm"
};
const isApprovedRepository = (repo) => !repo.private && !repo.fork && Object.hasOwn(approvedRepositories, repo.name);
const featuredProjectIds = ["developer-portfolio", "corporate-wordpress", "next-jobs", "next-ecomm"];
const archiveProjectIds = ["sleep-late-lab-legacy"];
const caseStudyPaths = { "corporate-wordpress":"./projects/corporate-website/", "developer-portfolio":"./projects/portfolio/", "next-jobs":"./projects/next-jobs/", "next-ecomm":"./projects/next-ecomm/" };

const skillGroups = [
  { title: "Front-end", items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Responsive Design"] },
  { title: "CMS / Web", items: ["WordPress", "Divi", "WooCommerce", "Multilingual Websites"] },
  { title: "Development", items: ["Git", "GitHub", "REST APIs", "API Integration", "Deployment"] },
  { title: "AI-assisted Development", items: ["AI coding tools", "Rapid prototyping", "Workflow automation", "Human-reviewed implementation"] },
  { title: "Growth", items: ["SEO", "GA4", "Google Tag Manager", "Microsoft Clarity", "Search Console"] }
];

const detailTranslations = {
  ja: { "Semantic markup · Accessibility":"セマンティックHTML・アクセシビリティ","Responsive UI · Modern layouts":"レスポンシブUI・モダンレイアウト","Interactive UI · Data processing":"インタラクティブUI・データ処理","Client sites · Divi · WooCommerce":"クライアントサイト・Divi・WooCommerce","Version control · GitHub Pages":"バージョン管理・GitHub Pages","Mobile-first interfaces":"モバイルファースト設計","Metadata · Structure · Performance":"メタデータ・構造・パフォーマンス","Requirements · Coding · Review · Documentation · Test support":"要件整理・コード生成・レビュー・文書作成・テスト補助" },
  "zh-TW": { "Semantic markup · Accessibility":"語意化標記・無障礙設計","Responsive UI · Modern layouts":"響應式介面・現代版面","Interactive UI · Data processing":"互動介面・資料處理","Client sites · Divi · WooCommerce":"客戶網站・Divi・WooCommerce","Version control · GitHub Pages":"版本控制・GitHub Pages","Mobile-first interfaces":"行動優先介面","Metadata · Structure · Performance":"中繼資料・結構・效能","Requirements · Coding · Review · Documentation · Test support":"需求整理・程式生成・審查・文件・測試支援" }
};

let apiFallbackUsed = false;
const projectUiLabels = {
  en: { "status.client": "Client Work", "status.legacy": "Legacy" },
  ja: { "status.client": "クライアント案件", "status.legacy": "旧サイト" },
  "zh-TW": { "status.client": "客戶專案", "status.legacy": "舊網站" }
};
// getTranslation returns the key itself when a string is missing.
const tr = (key, fallback = key) => { const value = window.getTranslation?.(key); return value && value !== key ? value : projectUiLabels[language()]?.[key] || fallback; };
const language = () => window.getCurrentLanguage?.() || "ja";
const projectSummaryKeys = {"corporate-wordpress":"project.corporate","sleep-late-lab-legacy":"project.sleepLegacy","next-jobs":"project.jobs","next-ecomm":"project.ecommerce","developer-portfolio":"project.portfolio"};
const projectDetailTranslations = {
  "zh-CN":{
    "corporate-wordpress":["企划 / 信息架构 / WordPress实施 / 移动端适配 / 基础SEO / 上线","已上线客户项目・公司名称与网址不公开"],"sleep-late-lab-legacy":["企划 / 信息架构 / 设计 / WordPress实施","2021年的制作案例・与目前的业务网站不同"],"next-jobs":["UI设计 / SvelteKit前端 / PocketBase API集成","编程训练营学习项目・原型"],"next-ecomm":["企划 / UI设计 / 全栈实施","公开作品集原型"],"developer-portfolio":["信息架构 / 设计 / 开发 / SEO / 发布","正在GitHub Pages公开运行"]},
  ko:{
    "corporate-wordpress":["기획 / 정보 구조 / WordPress 구현 / 모바일 대응 / 기본 SEO / 공개","공개된 고객 프로젝트 · 회사명과 URL 비공개"],"sleep-late-lab-legacy":["기획 / 정보 구조 / 디자인 / WordPress 구현","2021년 제작 실적 · 현재 사업 사이트와는 다름"],"next-jobs":["UI 디자인 / SvelteKit 프런트엔드 / PocketBase API 연동","부트캠프 학습 과제 · 프로토타입"],"next-ecomm":["기획 / UI 디자인 / 풀스택 구현","공개 포트폴리오 프로토타입"],"developer-portfolio":["정보 구조 / 디자인 / 개발 / SEO / 배포","GitHub Pages에서 운영 중"]},
  th:{
    "corporate-wordpress":["วางแผน / สถาปัตยกรรมข้อมูล / พัฒนา WordPress / รองรับมือถือ / SEO พื้นฐาน / เผยแพร่","โปรเจกต์ลูกค้าที่เผยแพร่แล้ว・ไม่เปิดเผยชื่อบริษัทและ URL"],"sleep-late-lab-legacy":["วางแผน / สถาปัตยกรรมข้อมูล / ออกแบบ / พัฒนา WordPress","ผลงานปี 2021・ไม่ใช่เว็บไซต์ธุรกิจปัจจุบัน"],"next-jobs":["ออกแบบ UI / ฟรอนต์เอนด์ SvelteKit / เชื่อมต่อ PocketBase API","โปรเจกต์เรียนรู้จากบูตแคมป์・ต้นแบบ"],"next-ecomm":["วางแผน / ออกแบบ UI / พัฒนาแบบฟูลสแตก","ต้นแบบพอร์ตโฟลิโอสาธารณะ"],"developer-portfolio":["สถาปัตยกรรมข้อมูล / ออกแบบ / พัฒนา / SEO / เผยแพร่","เผยแพร่และดูแลบน GitHub Pages"]},
  vi:{
    "corporate-wordpress":["Lập kế hoạch / Kiến trúc thông tin / WordPress / Giao diện di động / SEO cơ bản / Xuất bản","Dự án khách hàng đã xuất bản・không công khai tên công ty và URL"],"sleep-late-lab-legacy":["Lập kế hoạch / Kiến trúc thông tin / Thiết kế / WordPress","Sản phẩm năm 2021・không phải website kinh doanh hiện tại"],"next-jobs":["Thiết kế UI / Front-end SvelteKit / Tích hợp PocketBase API","Dự án học tập tại bootcamp・Nguyên mẫu"],"next-ecomm":["Lập kế hoạch / Thiết kế UI / Triển khai full-stack","Nguyên mẫu portfolio công khai"],"developer-portfolio":["Kiến trúc thông tin / Thiết kế / Phát triển / SEO / Phát hành","Đang hoạt động trên GitHub Pages"]},
  es:{
    "corporate-wordpress":["Planificación / Arquitectura de información / WordPress / Adaptación móvil / SEO básico / Publicación","Proyecto de cliente publicado・nombre y URL confidenciales"],"sleep-late-lab-legacy":["Planificación / Arquitectura de información / Diseño / WordPress","Trabajo de 2021・no es el sitio actual del negocio"],"next-jobs":["Diseño UI / Front-end SvelteKit / Integración de PocketBase API","Proyecto de aprendizaje en un bootcamp・Prototipo"],"next-ecomm":["Planificación / Diseño UI / Implementación full-stack","Prototipo público de portfolio"],"developer-portfolio":["Arquitectura de información / Diseño / Desarrollo / SEO / Publicación","Publicado y mantenido en GitHub Pages"]}
};
const localized = (project) => {
  if (language() === "en") return project; // The base fields are the English copy.
  const direct = project.translations?.[language()];
  if (direct) return { ...project, ...direct };
  const summaryKey = projectSummaryKeys[project.id];
  const details = projectDetailTranslations[language()]?.[project.id];
  return { ...project, summary: summaryKey ? tr(summaryKey, project.summary) : project.summary, ...(details ? { role: details[0], currentState: details[1] } : {}) };
};

function createLink(label, url) { const a=document.createElement("a"); a.href=url; a.target="_blank"; a.rel="noopener noreferrer"; a.textContent=`${label} ↗`; if(label.toLowerCase()==="demo")a.dataset.track="portfolio_demo_click";else if(url.includes("github.com/"))a.dataset.track="github_click";return a; }
function createVisual(project) { const v=document.createElement("div"); v.className="project-visual project-visual-placeholder"; if(project.image){const [src,w,h]=project.image;const img=document.createElement("img");img.src=src;img.width=w;img.height=h;img.loading="lazy";img.decoding="async";img.alt=`${project.title} ${language()==="ja"?"プロジェクト画面":language()==="zh-TW"?"專案畫面":"project preview"}`;v.classList.remove("project-visual-placeholder");v.append(img);}else{v.setAttribute("aria-hidden","true");v.textContent=project.title.slice(0,2).toUpperCase();}return v; }
function techList(items){const ul=document.createElement("ul");ul.className="tech-list";items.forEach(x=>{const li=document.createElement("li");li.textContent=x;ul.append(li);});return ul;}

function createFeaturedCard(source, index, detailed = false) {
  const project = localized(source);
  const article = document.createElement("article");
  article.id = project.id;
  article.className = "project-card project-card-featured";
  article.append(createVisual(project));

  const body = document.createElement("div");
  body.className = "project-card-body";
  const isPrivate = project.sourceStatus?.startsWith("Private");
  const isPublic = project.links.some(([, url]) => url.includes("github.com/"));
  body.insertAdjacentHTML("beforeend", `<div class="project-meta"><span>${String(index + 1).padStart(2, "0")}</span><span class="project-badges"><span>${tr(`status.${project.status}`, project.status)}</span>${isPrivate ? `<span>${tr("status.private", "Private")}</span>` : isPublic ? "<span>GitHub Public</span>" : ""}</span></div><h3>${project.title}</h3><p class="project-summary">${project.summary}</p>`);

  if (detailed) {
    body.insertAdjacentHTML("beforeend", `<dl class="project-facts"><div><dt>${tr("project.role", "Role")}</dt><dd>${project.role}</dd></div><div><dt>${tr("project.tech", "Technologies")}</dt><dd class="project-tech-slot"></dd></div><div><dt>${tr("project.currentState", "Status")}</dt><dd>${project.currentState}</dd></div><div><dt>${tr("project.codeAvailability", "Code availability")}</dt><dd class="project-code-slot"></dd></div></dl>`);
    body.querySelector(".project-tech-slot").append(techList(project.technologies));
    const code = body.querySelector(".project-code-slot");
    if (isPrivate) {
      code.textContent = tr("project.codePrivate", "Private / Not publicly available");
    } else {
      const githubLinks = project.links.filter(([, url]) => url.includes("github.com/"));
      code.append(document.createTextNode(`${tr("project.codePublic", "Public GitHub repository")} `));
      githubLinks.forEach(([label, url]) => code.append(createLink(label, url)));
    }
    if (caseStudyPaths[project.id]) {
      const links = document.createElement("div");
      links.className = "project-links";
      const caseLink = document.createElement("a");
      caseLink.href = caseStudyPaths[project.id];
      caseLink.textContent = `${tr("content.caseStudy", "Case Study")} →`;
      links.append(caseLink);
      body.append(links);
    }
  } else {
    body.append(techList(project.technologies.slice(0, 3)));
    const facts = document.createElement("dl");
    facts.className = "project-facts project-facts-compact";
    facts.innerHTML = `<div><dt>${tr("project.role", "Role")}</dt><dd>${project.role}</dd></div><div><dt>${tr("project.currentState", "Status")}</dt><dd>${project.currentState}</dd></div>`;
    body.append(facts);
    const links = document.createElement("div");
    links.className = "project-links";
    const caseLink = document.createElement("a");
    caseLink.href = caseStudyPaths[project.id] || `./projects.html#${project.id}`;
    caseLink.textContent = caseStudyPaths[project.id] ? `${tr("content.caseStudy", "Case Study")} →` : `${tr("project.details", "View details")} →`;
    links.append(caseLink);
    if (project.links[0]) links.append(createLink(project.links[0][0], project.links[0][1]));
    body.append(links);
  }
  article.append(body);
  return article;
}

function createOtherCard(project,index){
  const article=document.createElement("article");
  article.className="project-card";
  article.append(createVisual(project));
  const body=document.createElement("div");
  body.className="project-card-body";
  const meta=document.createElement("div");
  meta.className="project-meta";
  const number=document.createElement("span");
  number.textContent=String(index+1).padStart(2,"0");
  const badges=document.createElement("span");
  badges.className="project-badges";
  const status=document.createElement("span");
  status.textContent=tr("status.public","Public");
  badges.append(status);
  meta.append(number,badges);
  const heading=document.createElement("h3");
  heading.textContent=project.title;
  const summary=document.createElement("p");
  summary.className="project-summary";
  summary.textContent=project.summary;
  body.append(meta,heading,summary,techList(project.technologies));
  const links=document.createElement("div");
  links.className="project-links";
  links.append(createLink("GitHub",project.githubUrl));
  if(project.demoUrl)links.append(createLink("Demo",project.demoUrl));
  body.append(links);
  article.append(body);
  return article;
}

function renderProjects(){const featured=document.getElementById("featured-project-grid"),archive=document.getElementById("archive-project-grid"),other=document.getElementById("other-project-grid"),isDetails=document.body.dataset.page==="projects";if(featured){featured.textContent="";const ids=isDetails?featuredProjectIds:["developer-portfolio","corporate-wordpress","next-jobs","next-ecomm"];ids.map(id=>featuredProjects.find(p=>p.id===id)).filter(Boolean).forEach((p,i)=>featured.append(createFeaturedCard(p,i,isDetails)));}if(archive){archive.textContent="";archiveProjectIds.map(id=>featuredProjects.find(p=>p.id===id)).filter(Boolean).forEach((p,i)=>archive.append(createFeaturedCard(p,i,true)));}if(other){other.textContent="";if(apiFallbackUsed){const notice=document.createElement("p");notice.className="project-api-notice";notice.setAttribute("role","status");notice.textContent=tr("projects.apiFallback","GitHub could not be reached. Showing a locally stored list of public projects.");other.append(notice);}Object.entries(repositoryLanguages).forEach(([name,lang],i)=>other.append(createOtherCard(repositoryCard(name,lang),i)));}}
function renderSkills(){const container=document.getElementById("skills-grid");if(!container)return;container.textContent="";const titles={ja:{"Front-end":"フロントエンド","CMS / Web":"CMS・Web制作","Development":"開発基盤","AI-assisted Development":"AI支援開発","Growth":"SEO・計測"},"zh-TW":{"Front-end":"前端開發","CMS / Web":"CMS・網站製作","Development":"開發工具","AI-assisted Development":"AI 輔助開發","Growth":"SEO・分析"}};const grid=document.createElement("div");grid.className="skill-group-grid";skillGroups.forEach(group=>{const card=document.createElement("article");card.className="skill-card";const heading=document.createElement("h3");heading.textContent=titles[language()]?.[group.title]||group.title;const list=document.createElement("ul");list.className="tech-list";group.items.forEach(item=>{const li=document.createElement("li");li.textContent=item;list.append(li);});card.append(heading,list);grid.append(card);});const working=document.createElement("p");working.className="skill-line";working.innerHTML=`<strong>${tr("skills.alsoWorking","Also working with:")}</strong> Python / Node.js / SQL / Svelte / Docker`;const creative=document.createElement("p");creative.className="skill-line";creative.innerHTML=`<strong>${tr("skills.creativeBackground","Creative background:")}</strong> Photography / Video / Copywriting / Figma`;container.append(grid,working,creative);}

// Descriptions come from the reviewed project data above, never from GitHub.
const repositoryCard = (name, language_) => { const project = localized(featuredProjects.find((p) => p.id === approvedRepositories[name])); return { title: name, summary: project.summary, technologies: [language_].filter(Boolean), githubUrl: `https://github.com/koshijpn/${name}`, demoUrl: null, image: project.image }; };
let repositoryLanguages = {};
async function loadOtherProjects(){
  if(!document.getElementById("other-project-grid"))return;
  try{
    const response=await fetch(GITHUB_REPOS_ENDPOINT,{headers:{Accept:"application/vnd.github+json"}});
    if(!response.ok)throw new Error(response.status);
    const repos=(await response.json()).filter(isApprovedRepository);
    apiFallbackUsed=false;
    repositoryLanguages=Object.fromEntries(repos.map((repo)=>[repo.name,repo.language]));
  }catch(error){
    console.warn("Public repositories could not be loaded",error);
    apiFallbackUsed=true;
    repositoryLanguages=Object.fromEntries(Object.keys(approvedRepositories).map((name)=>[name,null]));
  }
  renderProjects();
}
function renderAll(){renderSkills();renderProjects();document.querySelectorAll("a[href]").forEach(link=>{if(!link.getAttribute("href")?.startsWith("#"))link.href=window.KoshiLocale?.localizeUrl(link.href,language())||link.href;});}
document.addEventListener("DOMContentLoaded",()=>{renderAll();loadOtherProjects();});
document.addEventListener("languagechange",renderAll);
