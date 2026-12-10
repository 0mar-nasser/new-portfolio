"use client";

import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import { FiArrowUpRight } from "react-icons/fi";

const contactLinks = [
  {
    name: "Email",
    value: "omaraboghazi192002@gmail.com",
    href: "mailto:omaraboghazi192002@gmail.com",
    icon: FaEnvelope,
  },
  {
    name: "LinkedIn",
    value: "Omar Nasser",
    href: "https://www.linkedin.com/in/omar-naser-3607a725b/",
    icon: FaLinkedin,
  },
  {
    name: "GitHub",
    value: "0mar-nasser",
    href: "https://github.com/0mar-nasser",
    icon: FaGithub,
  },
  {
    name: "WhatsApp",
    value: "+971 50 340 7065",
    href: "https://wa.me/971503407065",
    icon: FaWhatsapp,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-[1100px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-heading text-[clamp(2.75rem,6vw,4.5rem)] font-bold tracking-[-0.035em] leading-[1.02] mb-8 text-white">
              Connect <br />
              <span className="text-white/30 italic font-medium">With Me.</span>
            </h2>
            <p className="font-sans font-normal text-gray-400 text-base md:text-lg leading-relaxed max-w-sm">
              I&apos;m always open to discussing new projects, full-stack
              opportunities, or technical collaborations.
            </p>
          </motion.div>

          {/* Minimal Links Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {contactLinks.map((link, i) => {
              const Icon = link.icon;
              const isExternal = link.href.startsWith("http");

              return (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="group p-6 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-green-400/30 hover:bg-green-400/[0.02] transition-all duration-500 flex flex-col justify-between h-40"
                >
                  <div className="flex justify-between items-start">
                    <div className="p-3 rounded-2xl bg-white/5 text-gray-400 group-hover:text-green-400 group-hover:bg-green-400/10 transition-all duration-500">
                      <Icon className="w-5 h-5" />
                    </div>
                    <FiArrowUpRight className="w-5 h-5 text-gray-600 group-hover:text-green-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-500" />
                  </div>

                  <div>
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-gray-500 mb-1">
                      {link.name}
                    </p>
                    <p className="font-sans text-white text-sm font-medium truncate">
                      {link.value}
                    </p>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Very subtle background light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/[0.02] blur-[120px] rounded-full -z-10" />
    </section>
  );
}
