"use client";

import {
  SiDocker,
  SiExpress,
  SiGit,
  SiGithub,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const technologies = [
  { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-400" },
  { name: "React.js", icon: SiReact, color: "text-cyan-400" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
  { name: "Node.js", icon: SiNodedotjs, color: "text-green-400" },
  { name: "Express.js", icon: SiExpress, color: "text-gray-200" },
  { name: "MongoDB", icon: SiMongodb, color: "text-emerald-400" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "text-sky-400" },
  { name: "MySQL", icon: SiMysql, color: "text-blue-300" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-300" },
  { name: "Docker", icon: SiDocker, color: "text-sky-400" },
  { name: "Git", icon: SiGit, color: "text-orange-400" },
  { name: "GitHub", icon: SiGithub, color: "text-gray-200" },
  { name: "Prisma", icon: SiPrisma, color: "text-teal-300" },
];

function MarqueeList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center animate-infinite-scroll group-hover:[animation-play-state:paused]"
    >
      {technologies.map((tech) => {
        const Icon = tech.icon;
        return (
          <li
            key={tech.name}
            className="flex items-center gap-2.5 sm:gap-3 mx-4 sm:mx-7 md:mx-9 select-none"
          >
            <Icon
              aria-hidden="true"
              className={`w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 shrink-0 ${tech.color}`}
            />
            <span className="font-mono text-xs sm:text-sm md:text-[15px] font-medium text-gray-300 whitespace-nowrap tracking-wide">
              {tech.name}
            </span>
            <span
              aria-hidden="true"
              className="ml-4 sm:ml-7 md:ml-9 text-white/15 text-xs select-none"
            >
              /
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export default function TechMarquee() {
  return (
    <div
      aria-label="Technology stack"
      className="w-full border-y border-white/10 bg-white/[0.02] py-4 sm:py-5 overflow-hidden"
    >
      <div className="group w-full inline-flex flex-nowrap overflow-hidden mask-[linear-gradient(to_right,transparent_0,black_48px,black_calc(100%-48px),transparent_100%)] sm:mask-[linear-gradient(to_right,transparent_0,black_128px,black_calc(100%-128px),transparent_100%)]">
        <MarqueeList />
        <MarqueeList hidden />
      </div>
    </div>
  );
}
