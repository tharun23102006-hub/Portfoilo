import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Building2,
  Calendar,
  Eye,
  FileText,
  Image as ImageIcon,
  Maximize2,
  X,
} from 'lucide-react';
import { portfolioData, type AchievementItem } from '../data/portfolioData';
import {
  loadUploadedAchievements,
  type StoredAchievementRecord,
} from '../utils/achievementsStorage';
import { SectionHeading } from './SectionHeading';

interface DisplayAchievement extends AchievementItem {
  isUserUploaded?: boolean;
  fileName?: string;
  fileSize?: number;
}

function buildDedupeKey(title: string, organization: string, date: string): string {
  return `${title.trim().toLowerCase()}::${organization.trim().toLowerCase()}::${date.trim().toLowerCase()}`;
}

export function Achievements() {
  const [uploadedItems, setUploadedItems] = useState<DisplayAchievement[]>([]);
  const [previewItem, setPreviewItem] = useState<DisplayAchievement | null>(null);
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});
  const objectUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    let mounted = true;

    loadUploadedAchievements().then((records) => {
      if (!mounted) return;
      const mapped: DisplayAchievement[] = records.map((rec: StoredAchievementRecord) => {
        const documentUrl = URL.createObjectURL(rec.blob);
        objectUrlsRef.current.push(documentUrl);

        let previewUrl = documentUrl;
        if (rec.previewBlob) {
          previewUrl = URL.createObjectURL(rec.previewBlob);
          objectUrlsRef.current.push(previewUrl);
        }

        return {
          id: rec.id,
          title: rec.title,
          organization: rec.organization,
          date: rec.date,
          previewUrl,
          documentUrl,
          fileKind: rec.fileKind,
          fileName: rec.fileName,
          fileSize: rec.fileSize,
          imageAlt: `${rec.title} certificate from ${rec.organization}`,
          isUserUploaded: true,
        };
      });
      setUploadedItems(mapped);
    });

    return () => {
      mounted = false;
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      objectUrlsRef.current = [];
    };
  }, []);

  useEffect(() => {
    if (!previewItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewItem]);

  const allAchievements: DisplayAchievement[] = (() => {
    const seen = new Set<string>();
    const combined: DisplayAchievement[] = [];
    for (const item of [...uploadedItems, ...portfolioData.achievements]) {
      const dedupeKey = buildDedupeKey(item.title, item.organization, item.date);
      if (seen.has(item.id) || seen.has(dedupeKey)) continue;
      seen.add(item.id);
      seen.add(dedupeKey);
      combined.push(item);
    }
    return combined;
  })();

  return (
    <section id="achievements" className="py-5 sm:py-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Achievements"
          title="Achievements & Honors"
          description="Hackathons, technical symposiums, athletics honors, and award certificates."
        />

        {/* Achievement Cards Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {allAchievements.map((item, index) => {
            const canShowImage = Boolean(item.previewUrl && !imgFailed[item.id]);

            return (
              <motion.article
                key={item.id}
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
                  {/* Certificate Preview Box */}
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    aria-label={`Preview ${item.title}`}
                    className="group relative w-full aspect-[4/3] block rounded-xl overflow-hidden border border-white/10 bg-slate-950/80 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    {canShowImage ? (
                      <img
                        src={item.previewUrl}
                        alt={item.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImgFailed((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-contain bg-white transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#0b1224] via-[#0e1730] to-[#080d1c] text-center">
                        <Award className="w-8 h-8 text-blue-400 mb-2" aria-hidden="true" />
                        <p className="font-display text-sm font-semibold text-white line-clamp-2">
                          {item.title}
                        </p>
                      </div>
                    )}

                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#060913]/85 border border-white/15 text-[11px] font-medium text-slate-200 backdrop-blur-md shadow-lg transition-colors group-hover:border-blue-400/40 group-hover:text-white">
                      <Maximize2 className="w-3 h-3 text-blue-400" aria-hidden="true" />
                      <span>Preview</span>
                    </span>
                  </button>

                  {/* Title & Metadata */}
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-white leading-snug mb-2.5">
                      {item.title}
                    </h3>

                    <dl className="space-y-1.5 text-xs">
                      <div className="flex items-start gap-2">
                        <Building2
                          className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <dd className="text-slate-300 font-medium">{item.organization}</dd>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar
                          className="w-3.5 h-3.5 text-blue-400 shrink-0"
                          aria-hidden="true"
                        />
                        <dd className="text-slate-400">{item.date}</dd>
                      </div>
                    </dl>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="pt-3 border-t border-white/[0.08] flex items-center gap-2">
                  <a
                    href={item.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
                  >
                    <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>View Certificate</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="achievement-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto glass-surface rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
              <div className="min-w-0">
                <h3
                  id="achievement-modal-title"
                  className="font-display text-base sm:text-lg font-semibold text-white"
                >
                  {previewItem.title}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {previewItem.organization} · {previewItem.date}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={previewItem.documentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-xs font-medium text-white transition-all whitespace-nowrap"
                >
                  {previewItem.fileKind === 'pdf' ? (
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>Open Original</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="Close achievement preview"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/10 bg-slate-900/70 text-slate-300 hover:text-white hover:border-white/25 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6">
              <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-white/10 bg-slate-950">
                {previewItem.previewUrl && !imgFailed[previewItem.id] ? (
                  <img
                    src={previewItem.previewUrl}
                    alt={previewItem.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain bg-white"
                  />
                ) : (
                  <iframe
                    src={previewItem.documentUrl}
                    title={previewItem.title}
                    className="w-full h-full border-0 bg-white"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
