// Time-sensitive education records live here so every page and language can
// be updated from one place when enrolment status changes.
const career2026 = {
  education: {
    ja: ["北海道情報大学 経営情報学部：卒業・学士（経営情報学）", "文藻外語大学 新媒體暨管理學院 国際企業管理系修士課程：在学中"],
    en: ["Hokkaido Information University: Bachelor of Business Administration and Information Science degree", "Wenzao Ursuline University of Languages, College of New Media and Management, Master’s Program of International Business Administration (MBA Program): currently enrolled"],
    "zh-TW": ["北海道情報大學經營情報學部：畢業・學士（經營情報學）", "文藻外語大學新媒體暨管理學院國際企業管理系碩士班：在學中"],
    "zh-CN": ["北海道情报大学经营情报学部：毕业・学士（经营情报学）", "文藻外语大学国际企业管理硕士课程：在读"],
    ko: ["홋카이도정보대학교 경영정보학부: 졸업・경영정보학 학사", "원자오외국어대학교 국제기업관리 석사과정: 재학 중"],
    th: ["มหาวิทยาลัยสารสนเทศฮอกไกโด: สำเร็จการศึกษาระดับปริญญาตรี สาขาบริหารธุรกิจและสารสนเทศศาสตร์", "หลักสูตรปริญญาโทบริหารธุรกิจระหว่างประเทศ มหาวิทยาลัยภาษาเหวินจ่าว: กำลังศึกษา"],
    vi: ["Đại học Thông tin Hokkaido: đã tốt nghiệp, Cử nhân Quản trị Kinh doanh và Khoa học Thông tin", "Thạc sĩ Quản trị Kinh doanh Quốc tế tại Wenzao: đang theo học"],
    es: ["Hokkaido Information University: graduado, título de grado en Administración de Empresas y Ciencias de la Información", "Máster en Administración de Empresas Internacionales de Wenzao: actualmente matriculado"]
  },
  international: {
    ja: ["文藻外語大学 華語中心（2025年9月〜2026年8月）"],
    en: ["Wenzao Chinese Language Center (September 2025–August 2026)"],
    "zh-TW": ["文藻外語大學華語中心（2025年9月至2026年8月）"],
    "zh-CN": ["文藻外语大学华语中心（2025年9月至2026年8月）"],
    ko: ["원자오외국어대학교 중국어센터 (2025년 9월~2026년 8월)"],
    th: ["ศูนย์ภาษาจีน มหาวิทยาลัยภาษาเหวินจ่าว (กันยายน 2025–สิงหาคม 2026)"],
    vi: ["Trung tâm Hoa ngữ, Đại học Ngoại ngữ Wenzao (tháng 9/2025 – tháng 8/2026)"],
    es: ["Centro de Lengua China de Wenzao (septiembre de 2025–agosto de 2026)"]
  }
};

function renderCareer2026(event) {
  const requestedLanguage = typeof event?.detail === "string" ? event.detail : null;
  const language = requestedLanguage || window.getCurrentLanguage?.() || "ja";
  document.querySelectorAll("[data-career-2026]").forEach((container) => {
    const group = container.getAttribute("data-career-2026");
    const entries = career2026[group]?.[language] || career2026[group]?.en || [];
    container.replaceChildren(...entries.map((text) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      return paragraph;
    }));
  });
}

document.addEventListener("DOMContentLoaded", renderCareer2026);
document.addEventListener("languagechange", renderCareer2026);
