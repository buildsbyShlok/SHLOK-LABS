'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { projects } from '@/data/projects';
import { ProjectSignalDiagram } from '@/components/projects/ProjectSignalDiagram';
import { soundManager } from '@/lib/sound';

export function ProjectsSection() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="relative left-1/2 w-[min(calc(100vw-3rem),70rem)] -translate-x-1/2">
      <p className="section-number mb-2">03 // SELECTED WORK</p>
      <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">Engineering &amp; Hardware Projects</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => {
          const lead = project.hasInteractive3D;
          const wide = lead || project.id === 'gesture-robotic-arm';
          const monitoring = project.id === 'industrial-machine-monitoring';
          const diagram = monitoring || project.id === 'gesture-robotic-arm';
          const image = lead ? '/projects/delivery-model.webp' : project.heroImage;
          return (
            <motion.article key={project.id} initial={false}
              whileInView={reduceMotion ? undefined : { y: [8, 0] }}
              viewport={{ once: true }} transition={{ duration: 0.35 }}
              className={wide ? 'md:col-span-2' : ''}>
              <Link href={`/projects/${project.slug}`} onClick={() => soundManager.play('open')}
                className={`group grid h-full overflow-hidden rounded-sm border border-[var(--border)] bg-[#0c0c0e] transition-colors hover:border-blue-400/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 ${wide ? 'md:grid-cols-[1.15fr_1fr]' : 'content-start'}`}>
                {(image || diagram) && (
                  <div className={`relative overflow-hidden border-b border-[var(--border)] bg-[#09090b] ${wide ? 'md:border-r md:border-b-0' : ''} ${lead ? 'min-h-52 md:min-h-80' : 'min-h-44 sm:min-h-52'}`}>
                    {image ? <Image src={image} alt={lead ? 'Delivery robot chassis in the interactive 3D model' : project.gallery?.[0]?.title || project.title} fill sizes="(min-width: 768px) 540px, 90vw" className="object-contain motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]" />
                      : <ProjectSignalDiagram monitoring={monitoring} />}
                  </div>
                )}
                <div className="flex flex-col justify-center gap-3 p-6 sm:p-8">
                  <span className="font-mono text-xs uppercase tracking-widest text-blue-300">{monitoring ? 'Freelance · In development' : project.category}</span>
                  <h3 className={`font-semibold tracking-tight text-white ${lead ? 'text-3xl lg:text-5xl' : 'text-2xl lg:text-3xl'}`}>{project.title}</h3>
                  <p className="max-w-prose text-sm leading-relaxed text-zinc-300">{index < 4 ? project.description : project.subtitle}</p>
                  {project.id === 'third-eye' && <p className="font-mono text-xs text-zinc-400">e-Yantra 2024–25 · Semifinalist</p>}
                  <span className="mt-3 inline-flex items-center gap-2 font-mono text-xs uppercase text-blue-300">{lead ? 'Explore 3D case study' : 'View case study'} <ArrowUpRight aria-hidden size={16} /></span>
                </div>
              </Link>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
