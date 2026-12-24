import { Github, Linkedin, Mail, Phone, QrCode } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface FooterProps {
  onOpenQr?: () => void;
}

export function Footer({ onOpenQr }: FooterProps) {
  const { personal, social } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="shrink-0 border-t border-white/[0.08] py-3 sm:py-3.5 bg-[#050811]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-6">
        <div className="text-center sm:text-left flex flex-col sm:flex-row sm:items-center sm:gap-3">
          <p className="font-display text-xs sm:text-sm font-semibold text-white">
            Designed &amp; Developed by {personal.name}
          </p>
          <span aria-hidden="true" className="hidden sm:inline text-slate-600">
            ·
          </span>
          <p className="text-xs text-slate-400">
            © {currentYear} {personal.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={`mailto:${personal.email}`}
            aria-label="Email Tharun S"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/10 bg-slate-900/60 text-slate-300 hover:text-white hover:border-blue-400/40 transition-colors"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={`tel:${personal.phone}`}
            aria-label="Call Tharun S"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/10 bg-slate-900/60 text-slate-300 hover:text-white hover:border-blue-400/40 transition-colors"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={social.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/10 bg-slate-900/60 text-slate-300 hover:text-white hover:border-blue-400/40 transition-colors"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={social.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/10 bg-slate-900/60 text-slate-300 hover:text-white hover:border-blue-400/40 transition-colors"
          >
            <Linkedin className="w-4 h-4" aria-hidden="true" />
          </a>

          {onOpenQr && (
            <button
              type="button"
              onClick={onOpenQr}
              aria-label="Scan to View Portfolio QR Code"
              title="Scan to View Portfolio"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/10 bg-slate-900/60 text-slate-300 hover:text-white hover:border-blue-400/40 transition-colors cursor-pointer"
            >
              <QrCode className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
