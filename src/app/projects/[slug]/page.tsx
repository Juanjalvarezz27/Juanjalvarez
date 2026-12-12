import React from 'react';
import { notFound } from 'next/navigation';
import ProjectDetailView from '@/src/components/projects/ProjectDetailView';
import { PROJECTS_DATA, getProjectBySlug } from '@/src/data/projects';

// Genera los parámetros estáticos para cada proyecto del portafolio
export function generateStaticParams() {
  return Object.keys(PROJECTS_DATA).map((slug) => ({
    slug,
  }));
}

// Vista detallada de caso de estudio para /projects/[slug]
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug, 'es');

  if (!project) {
    notFound();
  }

  return <ProjectDetailView slug={slug} />;
}
