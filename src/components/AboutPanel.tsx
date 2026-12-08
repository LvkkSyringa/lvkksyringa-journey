"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const aboutGlassStyle = {
  backgroundColor: "rgba(14, 18, 32, 0.45)",
  backdropFilter: "blur(28px) saturate(115%) brightness(0.82)",
  WebkitBackdropFilter: "blur(28px) saturate(115%) brightness(0.82)",
};

export default function AboutPanel() {
  return (
    <div className="about-panel absolute inset-0 z-20 pointer-events-none p-4 sm:p-6">
      <div className="about-panel-inner relative mx-auto w-full max-w-6xl pointer-events-auto">
        <motion.div
          className="about-card about-card-profile glass min-w-0 p-6 xl:p-8"
          style={aboutGlassStyle}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
        >
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="relative size-28 overflow-hidden rounded-full ring-2 ring-white/20 xl:size-32">
              <Image src="/avatar1.jpg" alt="" fill sizes="(min-width: 1280px) 128px, 112px" className="object-cover" />
            </div>
            <div>
              <h2 className="text-4xl font-light tracking-wide text-white/90">Fengqiao Shi</h2>
              <p className="mt-1 text-lg text-white/60">LvkkSyringa</p>
              <p className="mt-1 text-sm text-white/55">Born in 2009</p>
            </div>
            <p className="text-lg leading-relaxed text-white/75">
              I make games, write stories, and follow the light with a camera.
            </p>
            <p className="text-sm leading-relaxed text-white/55">
              Douyin / Bilibili / Instagram <span className="block text-white/70">Lvkk_Syringa</span>
            </p>
          </div>
        </motion.div>

        <motion.div
          className="about-card about-card-photography glass min-w-0 p-6 xl:p-8"
          style={aboutGlassStyle}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
        >
          <p className="mb-4 text-lg leading-relaxed text-white/75">
            I photograph landscapes and the night sky for the light that almost goes unnoticed. Sometimes I have to look twice at a nearly empty frame before I see what the dark was holding.
          </p>
          <p className="text-lg leading-relaxed text-white/70 italic">
            I take photos to capture beauty.<br />
            I develop games to create beauty.
          </p>
        </motion.div>

        <motion.div
          className="about-card about-card-games glass min-w-0 p-6 xl:p-8"
          style={aboutGlassStyle}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8, ease: "easeOut" }}
        >
          <p className="mb-4 text-lg leading-relaxed text-white/75">
            I use code to give players a hand in how a story unfolds. Take a step to the side, raise a lantern, and color comes through a gray wall. I want hope to feel like something you can set in motion.
          </p>
          <p className="mb-5 text-lg leading-relaxed text-white/75">
            Someday, I’d love to build a small independent studio with friends who believe in that kind of story.
          </p>
          <figure className="border-t border-white/10 pt-4">
            <blockquote className="text-xl italic text-white/70">
              &ldquo;May all the beauty be blessed.&rdquo;
            </blockquote>
            <figcaption className="mt-1 text-sm text-white/55">— Honkai Impact 3rd</figcaption>
          </figure>
        </motion.div>
      </div>
    </div>
  );
}
