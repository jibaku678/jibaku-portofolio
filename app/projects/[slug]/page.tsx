import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Check, ExternalLink } from 'lucide-react'
import { projectsData } from '@/data/projects'

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }))
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projectsData.find((item) => item.slug === params.slug)

  if (!project) {
    notFound()
  }

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/#projects" className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-brand-700 mb-8">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Selected Projects
      </Link>

      <div className="space-y-3 pb-8 border-b border-slate-200 dark:border-slate-800">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600">{project.category}</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
          {project.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">{project.shortDescription}</p>
        <div className="flex flex-wrap gap-4 text-xs text-slate-500 pt-1">
          <span><strong>Role:</strong> {project.role}</span>
          <span>•</span>
          <span><strong>Period:</strong> {project.period}</span>
        </div>
      </div>

      <div className="py-8 space-y-10 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
        <section>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Context & Challenge</h2>
          <p>{project.context}</p>
        </section>

        {project.link ? (
          <section className="flex justify-start">
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
            >
              View Project Source / Document
              <ExternalLink className="w-4 h-4" />
            </a>
          </section>
        ) : null}

        <section>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Approach & Methodology</h2>
          <ul className="space-y-2">
            {project.approach.map((item: string, i: number) => (
              <li key={i} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-brand-500 shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Tools & Technologies Used</h2>
          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool: string) => (
              <span key={tool} className="px-3 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200">
                {tool}
              </span>
            ))}
          </div>
        </section>

        <section className="p-6 rounded-xl bg-brand-50 dark:bg-brand-950/30 border border-brand-100 dark:border-brand-900/50">
          <h2 className="text-lg font-bold text-brand-900 dark:text-brand-300 mb-3">Key Results & Deliverables</h2>
          <ul className="space-y-2">
            {project.result.map((res: string, i: number) => (
              <li key={i} className="flex items-start gap-2 text-brand-900 dark:text-brand-200">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-2 shrink-0"></span>
                <span>{res}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Key Takeaway</h2>
          <p className="italic text-slate-600 dark:text-slate-400">{project.lessons}</p>
        </section>
      </div>
    </article>
  )
}