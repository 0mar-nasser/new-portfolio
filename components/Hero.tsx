"use client";

import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa6";
import TechMarquee from "@/components/TechMarquee";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/0mar-nasser",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/omar-naser-3607a725b/",
    icon: FaLinkedin,
  },
  {
    name: "Email",
    href: "mailto:omaraboghazi192002@gmail.com",
    icon: FaEnvelope,
  },
];

export default function Hero() {
  return (
    <section id="home" className="w-full pt-12 md:pt-20">
      <div className="max-w-[1200px] mx-auto px-6 pb-16 md:pb-24 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        {/* Left Column: Name, Title, Specialization, Intro, CTAs & Socials */}
        <div className="md:col-span-7">
          <div className="mb-6">
            <motion.h1
              className="font-heading font-bold tracking-[-0.03em] leading-[1.08] text-[clamp(2.5rem,5.5vw,4rem)] text-white"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              Omar Nasser Ibrahim
            </motion.h1>

            <motion.p
              className="font-sans font-medium text-[clamp(1.25rem,2.4vw,1.875rem)] tracking-[-0.015em] text-green-300 mt-3"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6, ease: "easeOut" }}
            >
              Full-Stack JavaScript Developer
            </motion.p>

            <motion.p
              className="font-mono font-normal text-sm sm:text-base md:text-lg tracking-wide text-gray-300 mt-2.5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
            >
              Next.js | React.js | TypeScript | Node.js
            </motion.p>
          </div>

          <motion.p
            className="font-sans font-normal text-base md:text-lg text-gray-300 leading-relaxed max-w-xl mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
          >
            Building production web applications, multilingual service
            platforms, REST APIs, and database-backed admin dashboards with a
            focus on clean code and reliable performance.
          </motion.p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <motion.button
              className="relative px-6 py-3 rounded-full text-white font-medium overflow-hidden"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              whileHover="hover"
              whileTap={{ scale: 0.96 }}
            >
              {/* Glass Background */}
              <div className="absolute inset-0 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full" />

              {/* Hover Glow */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-white/10 to-transparent opacity-0"
                variants={{
                  hover: { opacity: 1 },
                }}
                transition={{ duration: 0.3 }}
              />

              {/* Content */}
              <motion.div
                className="relative flex items-center gap-2"
                variants={{
                  hover: { x: 5 },
                }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <a href="#projects" className="tracking-wide">
                  View Projects
                </a>

                <motion.span
                  variants={{
                    hover: { x: 5 },
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  →
                </motion.span>
              </motion.div>
            </motion.button>

            <motion.button
              className="relative z-10 text-white text-sm font-medium rounded-full cursor-pointer overflow-hidden"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              whileHover="hover"
              whileTap={{ scale: 0.96 }}
            >
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-full bg-linear-to-r from-green-400/20 to-emerald-500/20 blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />

              {/* Main Layer */}
              <motion.div
                className="relative flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/5 backdrop-blur-xl border border-white/10"
                variants={{
                  hover: {
                    scale: 1.05,
                    borderColor: "#4ade80",
                  },
                }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
              >
                <span className="tracking-wide">Download CV</span>
              </motion.div>

              {/* Sliding Download Layer */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center rounded-full bg-gradient-to-r from-green-400 to-emerald-500 text-black font-semibold"
                initial={{ y: "100%" }}
                variants={{
                  hover: { y: "0%" },
                }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              >
                <motion.div className="flex items-center gap-2">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <a href="/CV/Omar_Nasser_Full-Stack_CV.pdf" download>
                    Download
                  </a>
                </motion.div>
              </motion.div>
            </motion.button>
          </div>

          {/* Social Links */}
          <motion.div
            className="flex items-center gap-4 pt-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
          >
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.name === "Email" ? undefined : "_blank"}
                  rel={
                    social.name === "Email" ? undefined : "noopener noreferrer"
                  }
                  aria-label={social.name}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-green-400 hover:border-green-400/40 transition-colors duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </motion.div>
        </div>

        {/* Right Column: Prominent Profile Image (No Floating Icons) */}
        <motion.div
          className="md:col-span-5 flex justify-center md:justify-end"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        >
          <div className="w-72 sm:w-80 md:w-full max-w-[360px] glass-card p-3 border-white/15 shadow-[0_0_50px_rgba(74,222,128,0.08)]">
            <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#0b1f17]">
              <img
                src="/assets/Me.jpeg"
                alt="Omar Nasser Ibrahim"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f17]/60 via-transparent to-transparent" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Full-Width Infinite Technology Marquee Immediately Below Hero */}
      <TechMarquee />
    </section>
  );
}
