import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import QRCode from 'qrcode';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileBadge2,
  QrCode,
  Smartphone,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const FALLBACK_LIVE_URL = 'https://portfolio-a3b6a.web.app';

function resolveLivePortfolioUrl(): string {
  const configured = portfolioData.personal.liveUrl?.trim();
  if (!configured) return FALLBACK_LIVE_URL;

  try {
    const parsed = new URL(configured);
    const isLocalHost =
      parsed.hostname === 'localhost' ||
      parsed.hostname === '127.0.0.1' ||
      parsed.hostname === '0.0.0.0';
    if (isLocalHost || parsed.protocol !== 'https:') {
      return FALLBACK_LIVE_URL;
    }
    return parsed.toString().replace(/\/$/, '');
  } catch {
    return FALLBACK_LIVE_URL;
  }
}

export function ScanPortfolioQR() {
  const portfolioUrl = resolveLivePortfolioUrl();
  const [qrPreviewSrc, setQrPreviewSrc] = useState<string>('');
  const [qrDownloadSrc, setQrDownloadSrc] = useState<string>('');
  const [qrError, setQrError] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;

    async function generateQrCodes() {
      try {
        const [previewDataUrl, downloadDataUrl] = await Promise.all([
          QRCode.toDataURL(portfolioUrl, {
            width: 512,
            margin: 3,
            errorCorrectionLevel: 'H',
            color: {
              dark: '#060913',
              light: '#FFFFFF',
            },
          }),
          QRCode.toDataURL(portfolioUrl, {
            width: 1024,
            margin: 4,
            errorCorrectionLevel: 'H',
            color: {
              dark: '#000000',
              light: '#FFFFFF',
            },
          }),
        ]);

        if (!active) return;
        setQrPreviewSrc(previewDataUrl);
        setQrDownloadSrc(downloadDataUrl);
        setQrError(false);
      } catch {
        if (!active) return;
        setQrError(true);
      }
    }

    generateQrCodes();
    return () => {
      active = false;
    };
  }, [portfolioUrl]);

  const handleDownloadQr = () => {
    if (!qrDownloadSrc) return;
    const link = document.createElement('a');
    link.href = qrDownloadSrc;
    link.download = 'Tharun-S-Portfolio-QR.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(portfolioUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = portfolioUrl;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="qr" className="py-5 sm:py-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Quick Access"
          title="Scan to View Portfolio"
          description="Share or open the live portfolio website instantly from any smartphone, resume, or visiting card."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
        >
          {/* Left Column: Crisp QR Code Display */}
          <div className="lg:col-span-5 flex flex-col items-center text-center">
            <div className="relative p-4 rounded-2xl bg-white shadow-[0_20px_50px_rgba(37,99,235,0.18)] ring-1 ring-white/20">
              {qrPreviewSrc && !qrError ? (
                <img
                  src={qrPreviewSrc}
                  alt={`QR code linking to ${portfolioUrl}`}
                  className="w-44 h-44 sm:w-52 sm:h-52 block rounded-lg select-none"
                />
              ) : (
                <div className="w-44 h-44 sm:w-52 sm:h-52 flex flex-col items-center justify-center rounded-lg bg-slate-100 text-slate-700 p-4">
                  <QrCode className="w-10 h-10 text-blue-600 mb-2" aria-hidden="true" />
                  <span className="text-xs font-medium">
                    {qrError ? 'Unable to generate QR code' : 'Generating QR code...'}
                  </span>
                </div>
              )}
            </div>

            <p className="mt-4 text-sm font-medium text-slate-200">
              Scan this QR code to explore my portfolio.
            </p>
          </div>

          {/* Right Column: Live Link & Action Controls */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <div>
              <p className="text-xs font-medium text-blue-400 mb-1.5">
                Live Portfolio Website
              </p>
              <a
                href={portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/10 bg-slate-950/70 font-mono text-xs sm:text-sm text-slate-100 hover:border-blue-400/40 hover:text-white transition-colors break-all"
              >
                <span>{portfolioUrl}</span>
                <ExternalLink className="w-3.5 h-3.5 text-blue-400 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={handleDownloadQr}
                disabled={!qrDownloadSrc}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Download QR Code</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-100 rounded-lg border border-white/15 bg-slate-900/70 hover:bg-slate-800/80 hover:border-blue-400/40 transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0 text-blue-400" aria-hidden="true" />
                    <span>Copy Portfolio Link</span>
                  </>
                )}
              </button>
            </div>

            <div className="pt-4 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
              <div className="flex items-start gap-2.5">
                <Smartphone className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-slate-100">Universal Mobile Scan</p>
                  <p className="text-slate-400 mt-0.5">
                    Works directly with any iOS, Android camera, or QR scanner app.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <FileBadge2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-slate-100">Resume &amp; Visiting Card Ready</p>
                  <p className="text-slate-400 mt-0.5">
                    Downloads as a crisp 1024 × 1024 px PNG with high error correction.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
