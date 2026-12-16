import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const initialFormState: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const { personal, social } = portfolioData;
  const [form, setForm] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'message' | null>(null);

  const copyText = async (text: string, field: 'email' | 'phone' | 'message') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API may be restricted in some preview contexts
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please add a subject.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const buildMailtoUrl = (data: FormState) => {
    const body = `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`;
    return `mailto:${personal.email}?subject=${encodeURIComponent(
      data.subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    };

    setSubmittedData(payload);
    setForm(initialFormState);
  };

  return (
    <section id="contact" className="py-5 sm:py-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Get in Touch"
          description="Open to software development, data analytics, and IT internship opportunities. Reach out directly or send a message below."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Direct Details & Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col gap-4 sm:gap-5"
          >
            <div className="glass-surface rounded-2xl p-5 sm:p-6 flex-1 flex flex-col justify-center">
              <div className="divide-y divide-white/[0.07]">
                {/* Email */}
                <div className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-blue-400" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-400">Email</p>
                      <a
                        href={`mailto:${personal.email}`}
                        className="text-sm font-medium text-slate-100 hover:text-blue-400 transition-colors break-all"
                      >
                        {personal.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(personal.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/10 bg-slate-900/60 text-slate-300 hover:text-white hover:border-blue-400/30 transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-blue-400" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-400">Phone</p>
                      <a
                        href={`tel:${personal.phone}`}
                        className="font-mono tabular-nums text-sm font-medium text-slate-100 hover:text-blue-400 transition-colors"
                      >
                        {personal.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(personal.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/10 bg-slate-900/60 text-slate-300 hover:text-white hover:border-blue-400/30 transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="py-3 first:pt-0 last:pb-0 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-blue-400" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Location</p>
                    <p className="text-sm font-medium text-slate-100">{personal.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Editable GitHub & LinkedIn Buttons */}
            <div className="glass-surface rounded-2xl p-5 sm:p-6">
              <p className="text-xs font-medium text-slate-400 mb-3">
                Professional Profiles
              </p>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={social.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 bg-slate-900/70 text-sm font-medium text-slate-100 hover:border-blue-400/40 hover:text-white transition-colors whitespace-nowrap"
                >
                  <Github className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
                  <span>{social.githubLabel}</span>
                </a>
                <a
                  href={social.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 bg-slate-900/70 text-sm font-medium text-slate-100 hover:border-blue-400/40 hover:text-white transition-colors whitespace-nowrap"
                >
                  <Linkedin className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                  <span>{social.linkedinLabel}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Functional Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 glass-surface rounded-2xl p-5 sm:p-6 flex flex-col"
          >
            {submittedData ? (
              <div className="flex-1 flex flex-col justify-center py-6 space-y-5">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-center">
                  <Check className="w-6 h-6 text-emerald-400" aria-hidden="true" />
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-white mb-2">
                    Message Ready to Send
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Thank you, {submittedData.name}. Launch your email client below to deliver
                    this message directly to{' '}
                    <span className="text-slate-100 font-medium">{personal.email}</span>, or copy
                    the formatted message.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildMailtoUrl(submittedData)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Open Email Client</span>
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        `Subject: ${submittedData.subject}\nFrom: ${submittedData.name} (${submittedData.email})\n\n${submittedData.message}`,
                        'message'
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-200 rounded-lg border border-white/15 bg-slate-900/70 hover:border-blue-400/40 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedField === 'message' ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="px-4 py-2.5 text-sm font-medium text-slate-400 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-300 mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full px-4 py-2.5 text-sm text-white placeholder:text-slate-500 bg-slate-950/70 border border-white/10 rounded-lg focus:outline-none focus:border-blue-400 transition-colors"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-slate-300 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full px-4 py-2.5 text-sm text-white placeholder:text-slate-500 bg-slate-950/70 border border-white/10 rounded-lg focus:outline-none focus:border-blue-400 transition-colors"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-slate-300 mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => {
                      setForm({ ...form, subject: e.target.value });
                      if (errors.subject) setErrors({ ...errors, subject: undefined });
                    }}
                    placeholder="Internship opportunity or project inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    className="w-full px-4 py-2.5 text-sm text-white placeholder:text-slate-500 bg-slate-950/70 border border-white/10 rounded-lg focus:outline-none focus:border-blue-400 transition-colors"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Share details about the role, team, or opportunity..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full px-4 py-2.5 text-sm text-white placeholder:text-slate-500 bg-slate-950/70 border border-white/10 rounded-lg focus:outline-none focus:border-blue-400 transition-colors resize-y"
                  />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                    )}
                  </div>
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
                  >
                    <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
