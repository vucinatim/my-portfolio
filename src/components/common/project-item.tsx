import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import React from 'react';
import { FaGithub } from 'react-icons/fa';

type ProjectItemProps = {
  name: string;
  description: string;
  contribution?: string;
  link?: string;
  github?: string;
  image: string;
  video?: string;
  technologies: string[];
  group: 'personal' | 'zerodays';
};

const ProjectItem: React.FC<ProjectItemProps> = ({
  name,
  description,
  contribution,
  link,
  github,
  image,
  video,
  technologies,
}) => {
  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-800 bg-white/[0.02] transition-colors hover:border-gray-700 hover:bg-white/[0.04]">
      <div className="flex flex-col items-stretch gap-5 p-5 md:flex-row md:gap-6">
        <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl border border-gray-800 bg-black md:w-[260px]">
          {video ? (
            <video
              src={video}
              poster={image}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label={name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              sizes="(max-width: 768px) 100vw, 260px"
            />
          )}
        </div>

        <div className="flex flex-1 flex-col">
          <div className="mb-2 flex items-start justify-between gap-3">
            <h3 className="text-xl font-semibold text-zinc-100">{name}</h3>
            <div className="flex shrink-0 items-center gap-3 pt-1">
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${name} on GitHub`}
                  className="text-gray-500 transition-colors hover:text-zinc-200">
                  <FaGithub className="h-[18px] w-[18px]" />
                </a>
              )}
              {link && (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${name}`}
                  className="text-gray-500 transition-colors hover:text-zinc-200">
                  <ArrowUpRight className="h-[18px] w-[18px]" />
                </a>
              )}
            </div>
          </div>

          <p className="text-sm leading-relaxed text-gray-400 md:text-base">
            {description}
          </p>

          {contribution && (
            <p className="mt-3 text-sm text-gray-500">
              <span className="text-zinc-300">My contribution:</span>{' '}
              {contribution}
            </p>
          )}

          <div className="mt-4 flex flex-wrap gap-1.5">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-gray-800 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-gray-400">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectItem;
