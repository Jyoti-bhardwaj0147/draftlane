import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

export function useEcosystemAnimation(
  root: RefObject<HTMLElement | null>,
  curve: (x: number, y: number, endX: number, endY: number) => string,
) {
  useLayoutEffect(() => {
    const section = root.current;
    if (!section) return;
    gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
    const scene = section.querySelector<HTMLElement>(".eco-scene")!;
    const svg = scene.querySelector("svg")!;
    const nodes = Array.from(scene.querySelectorAll<HTMLElement>("[data-node]"));
    const media = gsap.matchMedia();
    const ctx = gsap.context(() => {
      media.add({ mobile: "(max-width: 767px)", motion: "(prefers-reduced-motion: no-preference)", all: "all" }, context => {
        const { mobile, motion } = context.conditions!;
        const paths = nodes.map(node => svg.querySelector<SVGPathElement>(
          `[data-wire="${node.dataset.node}"] .eco-${mobile ? "narrow" : "wide"}`
        )!);
        const ambient = gsap.timeline({ paused: true, repeat: -1 });
        let particles: gsap.core.Timeline[] = [];
        let visible = false;
        let entered = false;
        const playback = () => {
          const paused = !motion || !visible || !entered || document.hidden;
          ambient.paused(paused);
          particles.forEach(timeline => timeline.paused(paused));
        };
        let frame = 0;
        function measure() {
          const { clientWidth: width, clientHeight: height } = scene;
          if (!width || !height) return;
          svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
          particles.forEach(timeline => timeline.kill());
          particles = [];
          nodes.forEach((node, index) => {
            const path = paths[index];
            path.setAttribute("d", curve(width / 2, height / 2, node.offsetLeft, node.offsetTop));
            if (!motion || (mobile && index === 1)) return;
            const dot = path.parentElement!.querySelector("circle")!;
            const duration = 3 + index * 0.43;
            const travel = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.6 + index * 0.3 });
            travel.fromTo(dot, { opacity: 0 }, { opacity: 0.95, duration: 0.4 }, index * 0.35)
              .fromTo(dot, { x: 0, y: 0 }, { motionPath: { path }, duration, ease: "none", immediateRender: false }, "<")
              .to(dot, { opacity: 0, duration: 0.35 }, "-=0.35");
            particles.push(travel);
          });
          playback();
        }
        measure();
        const resize = new ResizeObserver(() => {
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(measure);
        });
        resize.observe(scene);
        if (motion) {
          ambient.to(".eco-halo", { opacity: 0.55, scale: 1.035, duration: 3.6, yoyo: true, repeat: -1, ease: "sine.inOut" }, 0)
            .to(".eco-float", { y: -3, duration: 3.8, stagger: 0.3, yoyo: true, repeat: -1, ease: "sine.inOut" }, 0);
          gsap.timeline({ scrollTrigger: { trigger: section, start: "top 92%", once: true }, defaults: { ease: "power3.out" },
            onComplete: () => { entered = true; playback(); } })
            .from([".eco-eyebrow", ".draft-eco h2", ".eco-description"].map(s => section.querySelector(s)), { opacity: 0, y: 10, duration: 0.65, stagger: 0.1 })
            .from(".eco-mark", { opacity: 0, scale: 0.91, duration: 0.65 }, "-=0.45")
            .fromTo(paths, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.09, duration: 0.8 }, "-=0.35")
            .from(".eco-float", { opacity: 0, duration: 0.55, stagger: 0.1 }, "-=0.45");
        }
        const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; playback(); });
        observer.observe(scene);
        document.addEventListener("visibilitychange", playback);
        return () => {
          cancelAnimationFrame(frame);
          resize.disconnect();
          observer.disconnect();
          document.removeEventListener("visibilitychange", playback);
          particles.forEach(timeline => timeline.kill());
          svg.querySelectorAll("circle").forEach(dot => dot.style.opacity = "0");
        };
      }, section);
    }, section);
    return () => { media.revert(); ctx.revert(); };
  }, [root, curve]);
}
