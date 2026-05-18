import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FaGithub } from 'react-icons/fa';

type ProjectListItemProps = {
  emoji: string;
  name: string;
  description: string;
  link?: string;
  github?: string;
  image?: string;
  video?: string;
  fit?: 'cover' | 'contain';
};

const ProjectListItem: React.FC<ProjectListItemProps> = ({
  emoji,
  name,
  description,
  link,
  github,
  image,
  video,
  fit = 'cover',
}) => {
  const fitClass = fit === 'contain' ? 'object-contain' : 'object-cover';
  const primaryHref = link ?? github;
  const hasPreview = Boolean(image ?? video);

  const NameEl = primaryHref ? (
    <Link
      href={primaryHref}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-sky-500 transition-colors hover:text-sky-400">
      {name}
    </Link>
  ) : (
    <span className="font-medium text-zinc-200">{name}</span>
  );

  return (
    <li className="flex items-start gap-3 py-1.5">
      <span className="mt-0.5 text-base">{emoji}</span>
      <div className="flex flex-1 flex-wrap items-baseline gap-x-2 gap-y-0.5">
        {hasPreview ? (
          <HoverCard openDelay={120} closeDelay={80}>
            <HoverCardTrigger asChild>{NameEl}</HoverCardTrigger>
            <HoverCardContent side="top" className="w-72">
              <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-gray-800 bg-black">
                {video ? (
                  <video
                    src={video}
                    poster={image}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className={`h-full w-full ${fitClass}`}
                  />
                ) : (
                  image && (
                    <Image
                      src={image}
                      alt={name}
                      fill
                      sizes="280px"
                      className={fitClass}
                    />
                  )
                )}
              </div>
            </HoverCardContent>
          </HoverCard>
        ) : (
          NameEl
        )}
        <span className="text-sm text-gray-500">— {description}</span>
        {link && github && (
          <Link
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} on GitHub`}
            className="text-gray-500 transition-colors hover:text-zinc-200">
            <FaGithub className="h-[13px] w-[13px]" />
          </Link>
        )}
      </div>
    </li>
  );
};

export default ProjectListItem;
