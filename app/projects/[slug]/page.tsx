import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';
import ProjectPageComponent from '@/components/ProjectPage';
import ResumePageComponent from '@/components/ResumePage';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) return {};
  const title = `${project.title} · Jose Peon, Designer and AI Engineer`;
  const description = project.description || undefined;
  const images = [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Jose Peon' }];
  return {
    title,
    description,
    openGraph: { title, description, url: `/projects/${slug}`, siteName: 'Jose Peon', images, type: 'website' },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

export default async function ProjectRoute({ params }: PageProps) {
  const { slug } = await params;

  const project = projects.find(p => p.slug === slug);

  if (!project) {
    notFound();
  }

  if (slug === 'resume') {
    return <ResumePageComponent />;
  }

  return <ProjectPageComponent project={project} />;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}
