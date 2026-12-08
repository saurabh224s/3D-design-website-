"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

const capabilities = [
  {
    title: "Spatial experiences",
    description: "Interactive 3D environments and product stories designed to make complex ideas feel tangible.",
  },
  {
    title: "Human-centered motion",
    description: "Purposeful animation and responsive interactions that guide visitors without slowing them down.",
  },
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      timeline
        .fromTo(textRef.current, { opacity: 0, y: 36 }, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        })
        .fromTo(cardsRef.current, { opacity: 0, y: 32, rotateX: 10 }, {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.65,
          stagger: 0.15,
          ease: "power3.out",
        }, "-=0.35");
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative mx-auto max-w-7xl overflow-hidden px-6 py-24 md:py-32"
    >
      <div ref={textRef} className="mx-auto mb-16 max-w-3xl text-center">
        <h2 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
          Redefining <span className="text-neon-cyan">Digital Experiences</span>
        </h2>
        <p className="text-lg leading-relaxed text-gray-400">
          We combine spatial design, interactive technology, and considered motion
          to create digital experiences that feel as engaging as they look.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {capabilities.map((item, index) => (
          <article
            key={item.title}
            ref={(element) => { cardsRef.current[index] = element; }}
            className="glass relative flex min-h-64 flex-col justify-end overflow-hidden rounded-3xl p-8 sm:p-10"
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-neon-purple/10 via-transparent to-neon-cyan/5" />
            <div className="relative z-10">
              <h3 className="mb-3 text-2xl font-bold text-white">{item.title}</h3>
              <p className="leading-relaxed text-gray-300">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
