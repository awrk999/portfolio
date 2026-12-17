const ham = document.querySelector(".hamburger");
const menu = document.querySelector("nav");

ham.addEventListener("click", () => {
    ham.classList.toggle("active"); //.hamburgerにclass="active"を付与
    menu.classList.toggle("open");
});
menu.addEventListener("click", () => {
    ham.classList.remove("active"); //.hamburgerにclass="active"を付与
    menu.classList.remove("open");
});
// removeでクリックでメニューが消える



const pageTopBtn = document.getElementById("page-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        // 300pxスクロールしたら表示
        pageTopBtn.style.opacity = "1";
        pageTopBtn.style.visibility = "visible";
    } else {
        pageTopBtn.style.opacity = "0";
        pageTopBtn.style.visibility = "hidden";
    }
});



const btn = document.getElementById("show-btn");
const box = document.getElementById("image-box");

btn.addEventListener("click", () => {
    box.style.display = box.style.display === "none" ? "block" : "none";
});
