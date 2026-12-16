import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { BarChart3, ExternalLink, Maximize2, X } from 'lucide-react';
import { portfolioData, type ProjectItem } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [imageFailed, setImageFailed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="py-5 sm:py-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Project"
          title="Applied Data Analytics Showcase"
          description="Practical college initiative translating raw datasets into clear visual insights using Microsoft Power BI."
        />

        <div className="grid grid-cols-1 gap-8">
          {portfolioData.projects.map((project) => {
            const hasFailed = Boolean(imageFailed[project.id]);
            const hasProjectLink = Boolean(project.projectUrl && project.projectUrl.trim().length > 0);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="glass-surface rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                {/* Project Visual Media */}
                <div className="lg:col-span-6 relative flex bg-slate-950/60 aspect-video lg:aspect-auto lg:min-h-[320px]">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Preview ${project.title}`}
                    className="group relative w-full h-full flex items-stretch text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-400"
                  >
                    {!hasFailed && project.imageUrl ? (
                      <img
                        src={project.imageUrl}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImageFailed((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="lg:absolute lg:inset-0 w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-900 via-[#0d152a] to-slate-950 text-center">
                        <BarChart3 className="w-10 h-10 text-blue-400 mb-3" aria-hidden="true" />
                        <p className="font-display text-base font-semibold text-white">
                          {project.title}
                        </p>
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060913]/75 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#060913]/85 border border-white/15 text-xs font-medium text-slate-200 backdrop-blur-md">
                      <Maximize2 className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                      <span>Preview</span>
                    </span>
                  </button>
                </div>

                {/* Project Copy */}
                <div className="lg:col-span-6 p-5 sm:p-6 lg:p-8 flex flex-col justify-between gap-5">
                  <div>
                    <p className="text-xs font-medium text-blue-400 mb-2">
                      {project.subtitle}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-3">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">
                      {project.description}
                    </p>
                    {project.guidance && (
                      <p className="text-sm text-slate-400">
                        {project.guidance}
                      </p>
                    )}
                  </div>

                  <div className="pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    {/* Unboxed Technology Metadata */}
                    <p className="text-xs font-medium text-slate-400 leading-relaxed">
                      {project.tags.map((tag, idx) => (
                        <span key={tag}>
                          <span className="text-slate-200">{tag}</span>
                          {idx < project.tags.length - 1 && (
                            <span aria-hidden="true" className="mx-2 text-slate-600">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </p>

                    {hasProjectLink && (
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all whitespace-nowrap shrink-0"
                      >
                        <span>View Project</span>
                        <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto glass-surface rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
              <div>
                <h3 id="project-modal-title" className="font-display text-base sm:text-lg font-semibold text-white">
                  {selectedProject.title}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">{selectedProject.guidance}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/10 bg-slate-900/70 text-slate-300 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-video bg-slate-950">
              {!imageFailed[selectedProject.id] && selectedProject.imageUrl ? (
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <BarChart3 className="w-12 h-12 text-blue-400 mb-3" aria-hidden="true" />
                  <p className="text-slate-300">{selectedProject.title}</p>
                </div>
              )}
            </div>

            <div className="p-5 sm:p-6">
              <p className="text-sm text-slate-300 leading-relaxed">{selectedProject.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
