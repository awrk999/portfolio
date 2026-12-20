//トップページふわっと１文字ずつ

document.querySelectorAll(".top-text").forEach((el) => {
    const text = el.dataset.text || "";
    let index = 0;

    text.split(" ").forEach((word) => {
        const wordSpan = document.createElement("span");
        wordSpan.className = "word";

        [...word].forEach((ch) => {
            const charSpan = document.createElement("span");
            charSpan.className = "char";
            charSpan.textContent = ch;
            charSpan.style.animationDelay = `${index * 0.04}s`;
            wordSpan.appendChild(charSpan);
            index += 1;
        });

        el.appendChild(wordSpan);
    });
});

//ハンバーガーメニュー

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


const pagetop = document.querySelector('.pagetop');

window.addEventListener('scroll', () => {
  pagetop.classList.toggle('is-show', window.scrollY > 300);
});

pagetop.addEventListener('click', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({
    top: 0,
    behavior: reduceMotion ? 'auto' : 'smooth',
  });
});
