// ==========================
// Importations et plugins GSAP
// ==========================
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

// ==========================
// Hero Section
// ==========================
  gsap.from(".hero__title", {
    duration: 1,
    y: 50,
  });

  gsap.from(".hero__subtitle", {
    duration: 3,
    x: 50,
    delay: 0.5,
  });

// ==========================
// Competences Section
// ==========================




// ==========================
// About Section
// ==========================

/* let split = SplitText.create(".about__text--split", { type: "words, chars" });

gsap.from(split.chars, {
  duration: 1, 
  y: 10,
  autoAlpha: -1,
  stagger: 0.02
}); */