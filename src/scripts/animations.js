import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const motion = gsap.matchMedia();
const progressBar = document.querySelector('#scroll-progress');

motion.add('(prefers-reduced-motion: no-preference)', () => {
  const heroItems = document.querySelectorAll('.home-hero .hero-kicker, .home-hero .hero-title, .home-hero .hero-description, .home-hero .hero-bottom');
  if (heroItems.length) {
    gsap.from(heroItems, { y: 24, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power2.out', delay: 0.1 });
  }

  const bannerItems = document.querySelectorAll('.page-banner .reveal');
  if (bannerItems.length) {
    gsap.from(bannerItems, { y: 22, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power2.out' });
  }

  gsap.utils.toArray('.reveal').forEach((element) => {
    if (element.closest('.home-hero, .page-banner')) return;
    gsap.from(element, {
      y: 24,
      opacity: 0,
      duration: 0.65,
      ease: 'power2.out',
      scrollTrigger: { trigger: element, start: 'top 88%', once: true },
    });
  });

  if (progressBar) {
    ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => gsap.set(progressBar, { scaleX: self.progress }),
    });
  }
});
