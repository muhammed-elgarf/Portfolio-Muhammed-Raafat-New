import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { ASSETS, PERSONAL_INFO } from '../data/portfolioData';
import { Reveal, SectionHeader } from './MotionPrimitives';

const DIRECT_CHANNELS = [
  {
    label: 'Email',
    value: PERSONAL_INFO.email,
    href: `mailto:${PERSONAL_INFO.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: 'WhatsApp',
    value: PERSONAL_INFO.phone,
    href: PERSONAL_INFO.socials.whatsapp,
    icon: MessageCircle,
    external: true,
  },
  {
    label: 'Phone',
    value: PERSONAL_INFO.phone,
    href: PERSONAL_INFO.phoneHref,
    icon: Phone,
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/muhammed-raafat-qa-engineer',
    href: PERSONAL_INFO.socials.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/muhammed-elgarf',
    href: PERSONAL_INFO.socials.github,
    icon: Github,
    external: true,
  },
  {
    label: 'Instagram',
    value: '@muhammed__raafat',
    href: PERSONAL_INFO.socials.instagram,
    icon: Instagram,
    external: true,
  },
];

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setFormNotice(`Email address: ${PERSONAL_INFO.email}`);
    }
  };

  const handleComposeEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim() || 'Software Testing Opportunity';
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormNotice('Please complete your name, email address, and message.');
      return;
    }

    const bodyText = `Hello Muhammed,\n\n${trimmedMessage}\n\nBest regards,\n${trimmedName}\n${trimmedEmail}`;
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      trimmedSubject
    )}&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoUrl;
    setFormNotice(
      `Your email draft has been opened for ${PERSONAL_INFO.email}. You can also reach out directly on WhatsApp or LinkedIn.`
    );
  };

  return (
    <section
      id="contact"
      className="relative z-10 border-t border-white/8 bg-[#101113]/75 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="07"
          title="Let's Build Something Great Together."
          subtitle="Have an opportunity or want to discuss software quality and testing? Let's connect."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Direct Channels */}
          <Reveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm leading-relaxed text-[#A1A1AA]">
                Open to full-time Software Test Engineer, QA Automation, and freelance manual
                testing opportunities in Cairo, Egypt or remote.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/15 bg-[#15171A] px-4 py-2 text-xs font-medium text-[#E5E7EB] transition-colors hover:border-[#60A5FA]/50"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
                      <span>Copy Email Address</span>
                    </>
                  )}
                </button>

                <a
                  href={ASSETS.cvPdf}
                  download={ASSETS.cvDownloadName}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#E5E7EB] px-4 py-2 text-xs font-semibold text-[#08090B] transition-colors hover:bg-white"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download CV (PDF)</span>
                </a>
              </div>

              <ul className="mt-8 divide-y divide-white/8 border-t border-white/10">
                {DIRECT_CHANNELS.map((channel) => {
                  const Icon = channel.icon;
                  return (
                    <li key={channel.label}>
                      <a
                        href={channel.href}
                        target={channel.external ? '_blank' : undefined}
                        rel={channel.external ? 'noopener noreferrer' : undefined}
                        className="group flex min-h-[54px] items-center justify-between gap-4 py-3.5 transition-colors hover:text-[#60A5FA]"
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <Icon
                            className="h-4 w-4 shrink-0 text-[#858B98] transition-colors group-hover:text-[#60A5FA]"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-xs text-[#858B98]">{channel.label}</p>
                            <p className="truncate text-sm font-medium text-[#E5E7EB] transition-colors group-hover:text-white">
                              {channel.value}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#858B98] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#60A5FA]"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>

          {/* Right: Direct Email Draft Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleComposeEmail}
              className="rounded-2xl border border-white/10 bg-[#15171A] p-6 sm:p-8"
              noValidate
            >
              <div className="border-b border-white/8 pb-5">
                <h3 className="text-lg font-semibold text-[#E5E7EB]">Send a Direct Message</h3>
                <p className="mt-1 text-xs text-[#858B98]">
                  Prepares a ready-to-send email addressed to {PERSONAL_INFO.email}.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#A1A1AA]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#101113] px-4 py-3 text-sm text-[#E5E7EB] placeholder-[#858B98] transition-colors focus:border-[#60A5FA] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#A1A1AA]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#101113] px-4 py-3 text-sm text-[#E5E7EB] placeholder-[#858B98] transition-colors focus:border-[#60A5FA] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#A1A1AA]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="QA Engineer Role / Automation Project Inquiry"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#101113] px-4 py-3 text-sm text-[#E5E7EB] placeholder-[#858B98] transition-colors focus:border-[#60A5FA] focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#A1A1AA]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, team, or testing project..."
                  className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#101113] px-4 py-3 text-sm text-[#E5E7EB] placeholder-[#858B98] transition-colors focus:border-[#60A5FA] focus:outline-none"
                />
              </div>

              {formNotice && (
                <p
                  role="status"
                  className="mt-4 rounded-xl border border-[#60A5FA]/30 bg-[#60A5FA]/8 px-4 py-3 text-xs text-[#E5E7EB]"
                >
                  {formNotice}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E5E7EB] px-6 py-2.5 text-sm font-semibold text-[#08090B] transition-colors hover:bg-white"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </button>

                <a
                  href={PERSONAL_INFO.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#60A5FA]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Or message on WhatsApp</span>
                </a>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
