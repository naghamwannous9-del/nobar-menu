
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
