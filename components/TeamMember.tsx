'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  IconBrandGithub,
  IconBrandLinkedinFilled,
  IconBrandInstagram,
  IconBrandX,
  IconWorldWww,
} from '@tabler/icons-react';
import type { TeamMember as TeamMemberType } from '@/Data/Data';

const SOCIAL_CONFIG = [
  { key: 'linkedin', label: 'LinkedIn', Icon: IconBrandLinkedinFilled },
  { key: 'github', label: 'GitHub', Icon: IconBrandGithub },
  { key: 'instagram', label: 'Instagram', Icon: IconBrandInstagram },
  { key: 'x', label: 'X', Icon: IconBrandX },
  { key: 'website', label: 'Website', Icon: IconWorldWww },
] as const;

export function TeamMember({
  name,
  role,
  bio,
  image,
  socials,
  index = 0,
}: TeamMemberType & { index?: number }) {
  // Only render icons for links that actually exist in Data.ts
  const links = SOCIAL_CONFIG.filter(({ key }) => socials?.[key]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group w-full max-w-xs rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/30 transition-colors duration-300"
    >
      {/* Fixed ratio so every photo is the same size, whatever the source file */}
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <Image
          src={image}
          alt={`${name}, ${role}`}
          fill
          sizes="(min-width: 640px) 320px, 100vw"
          // object-top keeps faces in frame when the photo is cropped
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent pointer-events-none" />
      </div>

      <div className="p-6 text-center">
        <h3 className="text-xl font-bold text-foreground">{name}</h3>
        <p className="text-primary text-sm font-medium mb-3">{role}</p>
        <p className="text-muted-foreground text-sm leading-relaxed">{bio}</p>

        {links.length > 0 && (
          <ul className="mt-5 flex items-center justify-center gap-3">
            {links.map(({ key, label, Icon }) => (
              <li key={key}>
                <a
                  href={socials![key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${name} on ${label}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors"
                >
                  <Icon size={18} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.article>
  );
}