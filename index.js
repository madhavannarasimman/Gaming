// function slide() {
//   let slides = document.getElementsByClassName("imgslide");
//     for (let i = 0; i < slides.length; i++) {
//     slides[i].style.position = "relative";
//     slides[i].style.left = "-140px";
//   }
// }



// slider.js
// slider.js
// slider.js
// nav animation
    document.querySelector("nav nav img:first-child").style.left ="29%"
function Home(){
    let width=window.innerWidth
    if(width > 760 &&  width <883){
    document.querySelector("nav nav img:first-child").style.left ="28%"
    }
    else if(width > 883 && width < 959){
        document.querySelector("nav nav img:first-child").style.left ="29%"
    }
    else if(width>959){
        document.querySelector("nav nav img:first-child").style.left ="29%"
    }
}
function About(){
    let width=window.innerWidth
    if(width > 760 && width < 883){
    document.querySelector("nav nav img:first-child").style.left ="40%"
    }
    else if(width > 883 && width < 959){
        document.querySelector("nav nav img:first-child").style.left ="41%"
    }
     else if(width>959){
        document.querySelector("nav nav img:first-child").style.left ="43%"
    }
}
function Categories(){
    let width=window.innerWidth
    if(width > 760 && width < 883){
    document.querySelector("nav nav img:first-child").style.left ="53%"
}
else if(width > 883 && width < 959){
        document.querySelector("nav nav img:first-child").style.left ="56%"
    }
     else if(width>959){
        document.querySelector("nav nav img:first-child").style.left ="59%"
    }
}
function Contact(){
    let width=window.innerWidth
    if(width >760 && width < 883){
    document.querySelector("nav nav img:first-child").style.left ="68%"
}
else if(width > 883 && width < 959){
        document.querySelector("nav nav img:first-child").style.left ="71%"
    }
     else if(width>959){
        document.querySelector("nav nav img:first-child").style.left ="74%"
    }
}
document.addEventListener("DOMContentLoaded", function () {
    const leftBtn = document.querySelector(".fa-angle-left");
    const rightBtn = document.querySelector(".fa-angle-right");
    const sliderContainer = document.querySelector(".bg-info > .d-flex.overflow-hidden.w-100");
    const slides = document.getElementsByClassName("imgslide");

    let currentIndex = 0;
    const total = slides.length;

    // get width of one image
    function getImageWidth() {
        return slides[0] ? slides[0].clientWidth : 0;
    }

    // update view
    function slideToIndex(index) {
        if (index < 0) index = 0;
        if (index > total) index = total;

        currentIndex = index;

        // hide images before currentIndex
        for (let i = 0; i < total; i++) {
            if (i < currentIndex) {
                slides[i].style.display = "none"; // disappear
            } else {
                slides[i].style.display = "inline-block";
            }
        }

        // move the row (shift left by currentIndex images)
        const offset = -(getImageWidth() * currentIndex);
        sliderContainer.style.transform = `translateX(${offset}px)`;
        sliderContainer.style.transition = "transform 1s ease";
    }

    // left arrow → move forward
    window.slide = function () {
        if (currentIndex < total) {
            slideToIndex(currentIndex + 1);
        }
    };

    leftBtn.addEventListener("click", function () {
        if (currentIndex < total) {
            slideToIndex(currentIndex + 1);
        }
    });

    // ✅ right arrow → restore hidden images one by one
    window.slideBack = function () {
        if (currentIndex > 0) {
            slides[currentIndex - 1].style.display = "inline-block";
            slideToIndex(currentIndex - 1);
        }
    };

    rightBtn.addEventListener("click", function () {
        slideBack();
    });

    // init
    slideToIndex(0);
});
/////////////////////////////////////////////////////////
//myLogic



