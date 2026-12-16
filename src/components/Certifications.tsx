import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Award, Building2, Calendar, Hash, Maximize2, UserCheck, X } from 'lucide-react';
import { portfolioData, type CertificationItem } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

function CertificateArtwork({ title, holder }: { title: string; holder: string }) {
  return (
    <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8 bg-gradient-to-br from-[#0b1224] via-[#0e1730] to-[#080d1c] border border-blue-400/15 rounded-xl select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 text-blue-400">
          <Award className="w-5 h-5" aria-hidden="true" />
          <span className="font-display text-xs font-semibold tracking-wider uppercase">
            Certificate of Completion
          </span>
        </div>
        <span className="font-mono text-[11px] text-slate-400">Preview Unavailable</span>
      </div>

      <div className="py-6 text-center">
        <p className="text-xs text-slate-400 mb-2">This certifies that</p>
        <p className="font-display text-xl sm:text-2xl font-bold text-white mb-2">{holder}</p>
        <p className="text-xs text-slate-400 mb-3">successfully completed</p>
        <p className="font-display text-base sm:text-lg font-semibold text-blue-300">
          {title}
        </p>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-white/10 text-[11px] text-slate-400">
        <span>Data Analytics &amp; BI</span>
        <span>Verified Credential</span>
      </div>
    </div>
  );
}

export function Certifications() {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCert]);

  return (
    <section id="certifications" className="py-5 sm:py-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified Learning & Credentials"
          description="Structured training supporting practical data visualization and analytics capability."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {portfolioData.certifications.map((cert) => {
            const hasCustomImage = Boolean(cert.imageUrl && !imgFailed[cert.id]);

            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-12 glass-surface rounded-2xl p-5 sm:p-6 lg:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
              >
                {/* Certificate Image Preview Card Trigger */}
                <div className="md:col-span-6">
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    aria-label={`Preview ${cert.title} certificate`}
                    className="group relative w-full max-w-[440px] mx-auto aspect-[1403/992] block rounded-xl overflow-hidden border border-white/10 bg-slate-950/80 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    {hasCustomImage ? (
                      <img
                        src={cert.imageUrl}
                        alt={cert.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImgFailed((prev) => ({ ...prev, [cert.id]: true }))
                        }
                        className="w-full h-full object-contain bg-white transition-transform duration-300 group-hover:scale-[1.015]"
                      />
                    ) : (
                      <CertificateArtwork
                        title={cert.title}
                        holder={portfolioData.personal.name}
                      />
                    )}
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#060913]/85 border border-white/15 text-xs font-medium text-slate-200 backdrop-blur-md shadow-lg transition-colors group-hover:border-blue-400/40 group-hover:text-white">
                      <Maximize2 className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                      <span>Preview</span>
                    </span>
                  </button>
                </div>

                {/* Certificate Metadata */}
                <div className="md:col-span-6 flex flex-col justify-center">
                  <p className="text-xs font-medium text-blue-400 mb-2">
                    {cert.category}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-3">
                    {cert.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-5">
                    {cert.description}
                  </p>

                  <dl className="pt-4 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="flex items-start gap-2 sm:col-span-2">
                      <Building2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <dt className="text-slate-400">Issuing Organization</dt>
                        <dd className="text-slate-100 font-medium mt-0.5">{cert.issuer}</dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <UserCheck className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <dt className="text-slate-400">Awarded To</dt>
                        <dd className="text-slate-100 font-medium mt-0.5">
                          {portfolioData.personal.name}
                        </dd>
                      </div>
                    </div>

                    {cert.completedDate && (
                      <div className="flex items-start gap-2">
                        <Calendar className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <dt className="text-slate-400">Completed On</dt>
                          <dd className="text-slate-100 font-medium mt-0.5">
                            {cert.completedDate}
                          </dd>
                        </div>
                      </div>
                    )}

                    {cert.certificateCode && (
                      <div className="flex items-start gap-2 sm:col-span-2">
                        <Hash className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <dt className="text-slate-400">Certificate Code</dt>
                          <dd className="font-mono tabular-nums text-blue-300 font-medium mt-0.5">
                            {cert.certificateCode}
                          </dd>
                        </div>
                      </div>
                    )}
                  </dl>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Certificate Lightbox Preview Modal */}
      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto glass-surface rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
              <div>
                <h3 id="cert-modal-title" className="font-display text-base sm:text-lg font-semibold text-white">
                  {activeCert.title}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {activeCert.issuer}
                  {activeCert.completedDate ? ` · ${activeCert.completedDate}` : ''}
                  {activeCert.certificateCode ? ` · Code: ${activeCert.certificateCode}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/10 bg-slate-900/70 text-slate-300 hover:text-white hover:border-white/25 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 sm:p-6">
              <div className="aspect-[1403/992] w-full rounded-xl overflow-hidden border border-white/10 bg-slate-950">
                {activeCert.imageUrl && !imgFailed[activeCert.id] ? (
                  <img
                    src={activeCert.imageUrl}
                    alt={activeCert.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain bg-white"
                  />
                ) : (
                  <CertificateArtwork
                    title={activeCert.title}
                    holder={portfolioData.personal.name}
                  />
                )}
              </div>
              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                {activeCert.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
