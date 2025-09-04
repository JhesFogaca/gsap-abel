document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);


    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: '.stage',
            start: 'top top',
            end: '+=400',
            pin: true,
            scrub: true,

        }
    });

    tl.fromTo('.section-1', {
        opacity: 1
    }, {
        opacity: 0,
        duration: 1,
        ease: 'none'
    }, 0
    )

        .to('.image-container img', {
            scale: 8,
            transformOrigin: '10% right',
            ease: 'none'
        }, 0.3)

        .to('.section.hero', {
            scale: 1.1,
            transformOrigin: '80% center',
            ease: 'none'
        }),

        gsap.fromTo(".moto", {
            x: -500,
            opacity: 0,
        }, {
            x: 0, opacity: 1,
            ease: "none",
            scrollTrigger: {
                trigger: ".section-2",
                start: "top 45%",
                end: 'bottom 99%',

            }
        })
});