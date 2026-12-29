import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Building2,
  Calendar,
  Clock,
  ExternalLink,
  Eye,
  Hash,
  Layers,
  MapPin,
  Maximize2,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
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
        <span>Verified Credential</span>
        <span>{holder}</span>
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {portfolioData.certifications.map((cert, index) => {
            const hasCustomImage = Boolean(cert.imageUrl && !imgFailed[cert.id]);

            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index, 5) * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="glass-surface glass-surface-hover rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3.5">
                  {/* Certificate Image Preview Trigger */}
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    aria-label={`Preview ${cert.title} certificate`}
                    className="group relative w-full aspect-[4/3] block rounded-xl overflow-hidden border border-white/10 bg-slate-950/80 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    {hasCustomImage ? (
                      <img
                        src={cert.imageUrl}
                        alt={cert.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImgFailed((prev) => ({ ...prev, [cert.id]: true }))
                        }
                        className="w-full h-full object-contain bg-white transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <CertificateArtwork
                        title={cert.title}
                        holder={portfolioData.personal.name}
                      />
                    )}
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#060913]/85 border border-white/15 text-[11px] font-medium text-slate-200 backdrop-blur-md shadow-lg transition-colors group-hover:border-blue-400/40 group-hover:text-white">
                      <Maximize2 className="w-3 h-3 text-blue-400" aria-hidden="true" />
                      <span>Preview</span>
                    </span>
                  </button>

                  {/* Certificate Header & Summary */}
                  <div>
                    <p className="text-xs font-medium text-blue-400 mb-1.5">
                      {cert.category}
                    </p>
                    <h3 className="font-display text-base sm:text-lg font-bold text-white leading-snug mb-2">
                      {cert.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                </div>

                {/* Certificate Metadata & View Certificate Action */}
                <div className="space-y-4">
                  <dl className="pt-4 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="flex items-start gap-2 sm:col-span-2">
                      <Building2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <div className="min-w-0">
                        <dt className="text-slate-400">Issuing Organization</dt>
                        <dd className="text-slate-100 font-medium mt-0.5">{cert.issuer}</dd>
                      </div>
                    </div>

                    {cert.programme && (
                      <div className="flex items-start gap-2 sm:col-span-2">
                        <Layers className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <div className="min-w-0">
                          <dt className="text-slate-400">Programme</dt>
                          <dd className="text-slate-100 font-medium mt-0.5">{cert.programme}</dd>
                        </div>
                      </div>
                    )}

                    {cert.issuedBy && (
                      <div className="flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <dt className="text-slate-400">Issued By</dt>
                          <dd className="text-slate-100 font-medium mt-0.5">{cert.issuedBy}</dd>
                        </div>
                      </div>
                    )}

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
                          <dt className="text-slate-400">Date</dt>
                          <dd className="text-slate-100 font-medium mt-0.5">
                            {cert.completedDate}
                          </dd>
                        </div>
                      </div>
                    )}

                    {cert.duration && (
                      <div className="flex items-start gap-2">
                        <Clock className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <dt className="text-slate-400">Duration</dt>
                          <dd className="text-slate-100 font-medium mt-0.5">{cert.duration}</dd>
                        </div>
                      </div>
                    )}

                    {cert.location && (
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <dt className="text-slate-400">Location</dt>
                          <dd className="text-slate-100 font-medium mt-0.5">{cert.location}</dd>
                        </div>
                      </div>
                    )}

                    {cert.certificateCode && (
                      <div className="flex items-start gap-2 sm:col-span-2">
                        <Hash className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <div className="min-w-0">
                          <dt className="text-slate-400">Certificate Code</dt>
                          <dd className="font-mono tabular-nums text-blue-300 font-medium mt-0.5 break-all">
                            {cert.certificateCode}
                          </dd>
                        </div>
                      </div>
                    )}
                  </dl>

                  <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
                    {cert.certificatePdfUrl ? (
                      <a
                        href={cert.certificatePdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
                      >
                        <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>View Certificate</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveCert(cert)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
                      >
                        <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>View Certificate</span>
                      </button>
                    )}
                  </div>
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
              <div className="min-w-0">
                <h3 id="cert-modal-title" className="font-display text-base sm:text-lg font-semibold text-white">
                  {activeCert.title}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {activeCert.issuer}
                  {activeCert.completedDate ? ` · ${activeCert.completedDate}` : ''}
                  {activeCert.certificateCode ? ` · Code: ${activeCert.certificateCode}` : ''}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {activeCert.certificatePdfUrl && (
                  <a
                    href={activeCert.certificatePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-xs font-medium text-white transition-all whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open Original PDF</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/10 bg-slate-900/70 text-slate-300 hover:text-white hover:border-white/25 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6">
              <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-white/10 bg-slate-950">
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
