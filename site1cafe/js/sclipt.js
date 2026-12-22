// $(document).on('ready', function() {
//   $(".full").slick({
//     arrows: false,
//     dots: true,
//     autoplay: true,
//     autoplaySpeed: 1500,
//     speed: 1500,
//     fade: true,
//     pauseOnFocus: false,
//     pauseOnHover: false,
//     pauseOnDotsHover: false,
//   });
// });

// $(".full").slick({
//     arrows: false,
//     dots: false,
//     autoplay: true,
//     autoplaySpeed: 1500,
//     speed: 1500,
//     fade: true,
//     pauseOnFocus: false,
//     pauseOnHover: false,
//     pauseOnDotsHover: false,
// });

$(".full").slick({
    autoplay: true,
    autoplaySpeed: 2000,
    speed: 2000,
    fade: true,
    arrows: false,
    dots: true,
});

const ham = document.querySelector('.hamburger');
const menu = document.querySelector('nav');


ham.addEventListener('click',() => { 
    ham.classList.toggle('active'); //.hamburgerにclass="active"を付与
    menu.classList.toggle('open');
}); 
menu.addEventListener('click',() => { 
    ham.classList.remove('active'); //.hamburgerにclass="active"を付与
    menu.classList.remove('open');
}); 
// removeでクリックでメニューが消える



const pageTopBtn = document.getElementById('page-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) { // 300pxスクロールしたら表示
    pageTopBtn.style.opacity = '1';
    pageTopBtn.style.visibility = 'visible';
  } else {
    pageTopBtn.style.opacity = '0';
    pageTopBtn.style.visibility = 'hidden';
  }
});