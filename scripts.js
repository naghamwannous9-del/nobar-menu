function showMenu(menuId, button) {

    document.querySelectorAll(".menu-panel").forEach(panel => {
        panel.classList.remove("active");
    });

    document.querySelectorAll(".menu-tab").forEach(tab => {
        tab.classList.remove("active");
    });

    document.getElementById(menuId).classList.add("active");

    button.classList.add("active");
}


function toggleLanguage() {

    let language = document.documentElement.lang === "ar" ? "en" : "ar";


    document.documentElement.lang = language;

    document.documentElement.dir =
        language === "ar" ? "rtl" : "ltr";

    document.body.dataset.language = language;

    document.querySelectorAll("[data-ar][data-en]").forEach(element => {

        element.textContent = element.dataset[language];

    });

    document.getElementById("languageBtn").textContent =
        language === "ar" ? "English" : "العربية";

}
