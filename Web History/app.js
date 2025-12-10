
// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Hero Section Animations
gsap.timeline()
    .to(".hero h1", {
        opacity: 1,
        y: 0,
        duration: 2,
        ease: "power2.out"
    })
    .to(".hero .subtitle", {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power2.out"
    }, "-=1")
    .to(".hero .year", {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out"
    }, "-=0.5");

// Hero Background Parallax - Optimized for 1920x1080 aspect ratio
gsap.to(".hero-bg", {
    yPercent: -30, // Reduced for better visual effect with 16:9 ratio
    ease: "none",
    scrollTrigger: {
        trigger: ".hero",
        start: "bottom top",
        end: "top bottom",
        scrub: true
    }
});

// Parallax Backgrounds - Smooth transitions
const parallaxBgs = ['.bg-1', '.bg-2', '.bg-3', '.bg-4'];
const timelineItems = gsap.utils.toArray('.timeline-item');

parallaxBgs.forEach((bg, index) => {
    const bgElement = document.querySelector(bg);
    
    // Show background when corresponding timeline item comes into view
    if (timelineItems[index]) {
        gsap.to(bgElement, {
            opacity: 0.7,
            duration: 1,
            ease: "power2.inOut",
            scrollTrigger: {
                trigger: timelineItems[index],
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play reverse play reverse"
            }
        });

        // Parallax movement for each background
        gsap.to(bgElement, {
            yPercent: -20,
            ease: "none",
            scrollTrigger: {
                trigger: timelineItems[index],
                start: "top bottom",
                end: "bottom top",
                scrub: 1
            }
        });
    }
});

// Timeline Items Animation
timelineItems.forEach((item, index) => {
    const content = item.querySelector('.timeline-content');
    const image = item.querySelector('.timeline-image');
    const year = item.querySelector('.timeline-year');
    const stats = item.querySelectorAll('.stat');

    // Timeline content animation
    gsap.fromTo(content, 
        {
            opacity: 0,
            y: 100,
            scale: 0.8
        },
        {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
                trigger: item,
                start: "top 70%",
                end: "bottom 30%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Timeline image animation
    gsap.fromTo(image,
        {
            opacity: 0,
            scale: 0.6,
            rotation: index % 2 === 0 ? 5 : -5
        },
        {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: item,
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Year badge animation
    gsap.fromTo(year,
        {
            scale: 0,
            rotation: 180
        },
        {
            scale: 1,
            rotation: 0,
            duration: 1,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: item,
                start: "top 75%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Stats animation with stagger
    gsap.fromTo(stats,
        {
            opacity: 0,
            y: 30,
            scale: 0.8
        },
        {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: content,
                start: "top 60%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Parallax effect for timeline images
    gsap.to(image, {
        yPercent: index % 2 === 0 ? -30 : 30,
        ease: "none",
        scrollTrigger: {
            trigger: item,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
        }
    });
});

// Timeline line animation - Check if element exists before animating
const timelineLine = document.querySelector('.timeline');
if (timelineLine) {
    gsap.set(timelineLine, {
        '--line-scale': 0
    });
    
    gsap.to(timelineLine, {
        '--line-scale': 1,
        duration: 3,
        ease: "power2.out",
        scrollTrigger: {
            trigger: '.timeline',
            start: "top 80%",
            end: "bottom 20%",
            scrub: 1
        }
    });
}

// Footer Animation
gsap.timeline({
    scrollTrigger: {
        trigger: '.footer',
        start: "top 80%",
        toggleActions: "play none none reverse"
    }
})
.to('.footer h2', {
    opacity: 1,
    y: 0,
    duration: 1.5,
    ease: "power2.out"
})
.to('.footer p', {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power2.out"
}, "-=0.8");

// Mouse parallax effect for hero section - Optimized for 1920x1080
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    // Reduced movement range for better visual effect with 16:9 aspect ratio
    gsap.to('.hero-bg', {
        x: (mouseX - 0.5) * 30,
        y: (mouseY - 0.5) * 20, // Less vertical movement for 16:9 ratio
        duration: 1,
        ease: "power2.out"
    });
});

// Smooth scroll reveal for timeline content
ScrollTrigger.batch('.timeline-content h2, .timeline-content p', {
    onEnter: (elements) => {
        gsap.fromTo(elements, 
            {
                opacity: 0,
                y: 50
            },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power2.out"
            }
        );
    },
    onLeave: (elements) => {
        gsap.to(elements, {
            opacity: 0.3,
            duration: 0.5
        });
    },
    onEnterBack: (elements) => {
        gsap.to(elements, {
            opacity: 1,
            duration: 0.5
        });
    }
});

// Performance optimization - refresh ScrollTrigger on window resize
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});
