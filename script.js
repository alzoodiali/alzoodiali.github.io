
const translations = {
    en: {
        home: "Home",
        about: "About",
        skills: "Skills",
        projects: "Projects",
        contact: "Contact",

        greeting: "Hello, I'm",
        job: "Flutter Developer",
        intro: "I build modern mobile applications using Flutter and Dart, with experience in Laravel backend development.",

        "view-projects": "View My Projects",
        "contact-me": "Contact Me",

        "about-title": "About Me",
        "about-description": "I'm an IT graduate and Flutter Developer passionate about building practical, user-friendly applications.",

        "skills-title": "Technical Skills",
        "projects-title": "Featured Projects",

        "contact-title": "Let's Connect",
        "contact-description": "Feel free to contact me for opportunities and collaboration."
    },

    ar: {
        home: "الرئيسية",
        about: "من أنا",
        skills: "المهارات",
        projects: "المشاريع",
        contact: "تواصل معي",

        greeting: "مرحباً، أنا",
        job: "مطور تطبيقات Flutter",
        intro: "أعمل على تطوير تطبيقات حديثة باستخدام Flutter وDart، ولدي خبرة في تطوير الواجهات الخلفية باستخدام Laravel.",

        "view-projects": "مشاريعي",
        "contact-me": "تواصل معي",

        "about-title": "من أنا",
        "about-description": "خريج تقنية معلومات ومطور Flutter، أهتم ببناء تطبيقات عملية وسهلة الاستخدام.",

        "skills-title": "المهارات التقنية",
        "projects-title": "أبرز مشاريعي",

        "contact-title": "لنتواصل معاً",
        "contact-description": "يسعدني التواصل بشأن فرص العمل والتعاون."
    }
};

const languageButton = document.getElementById("language-toggle");

function setLanguage(language) {
    const selectedLanguage = translations[language]
        ? language
        : "en";

    document.documentElement.lang = selectedLanguage;
    document.documentElement.dir =
        selectedLanguage === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (translations[selectedLanguage][key]) {
            element.textContent = translations[selectedLanguage][key];
        }
    });

    languageButton.textContent =
        selectedLanguage === "en" ? "العربية" : "English";

    localStorage.setItem("portfolio-language", selectedLanguage);
}

const savedLanguage =
    localStorage.getItem("portfolio-language") || "en";

setLanguage(savedLanguage);

languageButton.addEventListener("click", () => {
    const currentLanguage = document.documentElement.lang;

    const newLanguage =
        currentLanguage === "en" ? "ar" : "en";

    setLanguage(newLanguage);
});

