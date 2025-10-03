// ==========================
// Importations et plugins GSAP
// ==========================
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';

gsap.registerPlugin(SplitText, ScrambleTextPlugin);

// ==========================
// Hero Section
// ==========================

let SplitTitle = SplitText.create('.hero__title', {
  type: 'chars',
  mask: 'chars',
});

let SplitSubtitle = SplitText.create('.hero__subtitle', {
  type: 'lines',
  mask: 'lines',
});

const tl = gsap.timeline({
  delay: 0.5,
  repeat: 12,
  repeatDelay: 1,
});

tl.from(SplitTitle.chars, {
  filter: 'blur(10px)',
  y: '-15%',
  opacity: 0,
  scale: 0.8,
  duration: 1.5,
  scrambleText: {
    text: '#',
    speed: 0.8,
  },
  stagger: {
    each: 0.5,
    from: 'left',
  },
  ease: 'power2.out',
})
  .from(SplitSubtitle.lines, {
    filter: 'blur(10px)',
    delay: 0.55,
    y: '100%',
    opacity: 0,
    scale: 0.5,
    duration: 0.55,
    ease: 'power1.out',
  })
  .to(SplitTitle.chars, {
    opacity: 100,
    y: 0,
    duration: 0.5,
  });
/*   gsap.from(".hero__title", {
    duration: 1,
    y: 50,
  });

  gsap.from(".hero__subtitle", {
    duration: 3,
    x: 50,
    delay: 0.5,
  }); */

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
