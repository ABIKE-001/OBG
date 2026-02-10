let tl = gsap.timeline();
tl.from(".title",{
    y:30,
    opacity:0,
    duration:0.6,
})

tl.from(".desc",{
    y:20,
    opacity:0,
    duration:0.5,
    stagger:0.2
})

tl.from(".executive-image",{
    x:-100,
    opacity:0,
    duration:0.8,
    ease:"power2.out"
}, "-=0.5")