// GSAP ScrollTrigger Parallax Implementation
gsap.registerPlugin(ScrollTrigger);

console.log("ScrollTrigger loaded"); // Debug log

// Parallax for Div 1
gsap.to("#parallax1", {
  backgroundPositionY: "-50%",
  ease: "none",
  scrollTrigger: {
    trigger: "#parallax1",
    start: "top bottom",
    end: "bottom top",
    scrub: 1,
  }
});

// Parallax for Div 3  
gsap.to("#mountain-parallax", {
  backgroundPositionY: "-50%", 
  ease: "none",
  scrollTrigger: {
    trigger: "#mountain-parallax",
    start: "top bottom", 
    end: "bottom top",
    scrub: 1,
  }
});

