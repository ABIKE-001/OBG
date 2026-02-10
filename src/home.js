let tl = gsap.timeline();
tl.from(".welcome",{
    y:-30,
    opacity:0,
    duration:0.6,
    stagger:0.4
})

tl.from(".home-desc",{
    y:20,
    opacity:0,
    duration:0.5,
    stagger:0.5
})

// tl.from(".executive-image",{
//     x:-100,
//     opacity:0,
//     duration:0.8,
//     ease:"power2.out"
// }, "-=0.5")

tl.from(".mayor-message",{
    y:-30,
    opacity:0,
    duration:0.8,
})

tl.from(".mayor-title",{
    y:20,
    opacity:0,
    duration:0.8,
    stagger:0.2
})

tl.from(".mayor-image",{
    x:-100,
    opacity:0,
    duration:0.8,
    ease:"power2.out"
}, "-=0.5")