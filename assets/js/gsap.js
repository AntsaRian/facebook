// Initialisation de GSAP et ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// section story
gsap.fromTo(".story", 
    {
        x: 900,
        opacity: 0.2
    },
    {
        x: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power3.Out"
    }
);

// section ambon story
gsap.fromTo(".sur_story", 
    {
        y: -200,
        opacity: 0
    },
    {
        y: 0,
        duration: 1.5,
        opacity: 1,
        ease: "power2.Out"
    }
);

// side bar
gsap.fromTo(".side_bar", 
    {
        x: -500,
        filter: "blur(10px)"
    },
    {
        x: 0,
        filter: "blur(0px)",
        duration: 1.5,
        ease: "power2.Out"
    }
);

// RESPONSIVE
ScrollTrigger.matchMedia({

  // Desktop : avec scrollTrigger
  "(min-width: 481px)": function() {
    for (let i = 1; i <= 10; i++) {
      gsap.fromTo(`#post_${i}`, 
        { y: 300 },
        { 
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: `#post_${i}`,
            start: "top bottom",
            toggleActions: "play none reverse reverse"
          }
        }
      );
    }
  },

  // Mobile : animation simple sans scrollTrigger
  "(max-width: 480px)": function() {
    for (let i = 1; i <= 10; i++) {
      gsap.fromTo(`#post_${i}`, 
        { y: 700, opacity: 0 },
        { 
          y: 0,
          opacity: 2,
          duration: 0.8,
          ease: "power1.out"
        }
      );
    }
  }

});