let tl1 = gsap.timeline();

tl1.from(".brand-logo h2", {
    y: 20,
    duration: 0.4,
    opacity: 0,
    delay: 0.5
})

tl1.from("nav .nav-container .menu", {
    duration: 0.6,
    opacity: 0,
})

tl1.from(".main-wrapper .main-container .main-left .main-heading h1", {
    x: -50,
    duration: 0.4,
    opacity: 0
})

tl1.from(".main-wrapper .main-container .main-left .heading-description p", {
    x: -50,
    duration: 0.4,
    opacity: 0
})

tl1.from(".main-wrapper .main-container .main-left .info-container .info-line1 p", {
    x: -50,
    duration: 0.4,
    opacity: 0
})

tl1.from(".main-wrapper .main-container .main-left .info-container .info-line2 p", {
    x: -50,
    duration: 0.4,
    opacity: 0
})

tl1.from(".main-wrapper .main-container .main-right .cards-wrapper .card", {
    duration: 0.9,
    opacity: 0,
    stagger: 0.4
})

// drop down animation

let menu = document.querySelector(".menu-icon i");
let dropDown = document.querySelector(".nav-dropdown");
let closeIcon = document.querySelector(".nav-dropdown .close-icon i");

let tl2 = gsap.timeline();

tl2.to(dropDown, {
    right: 0,
    duration: 0.8,
    ease: "power2.out"
})

tl2.from(".nav-dropdown .links ul li", {
    x: 50,
    duration: 0.6,
    ease: "power3.out",
    stagger: 0.2,
    opacity: 0
})

tl2.from(closeIcon, {
    duration: 0.4,
    opacity: 0
})

tl2.pause();

menu.addEventListener("click", () => {
    tl2.play();
})
closeIcon.addEventListener("click", () => {
    tl2.reverse();
})
