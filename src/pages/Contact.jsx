import React, { useEffect, useState } from 'react';
import { Building2, CheckCircle2, Info, Mail, MapPin, Send } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import { saveDemoContactSubmission } from '../utils/storage';

export default function Contact() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  useEffect(() => {
    document.title = "Contact | India's Landmark Cases";
  }, []);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please enter a subject for your inquiry.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const saved = saveDemoContactSubmission({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    });
    setSubmitted(saved);
    setForm({ fullName: '', email: '', subject: '', message: '' });
    setErrors({});
  };

  return (
    <div>
      <HeroSection
        compact
        eyebrow="Academic Inquiries & Feedback"
        title="Get in Touch"
        subtitle="Questions, suggestions, or academic contributions? We'd love to hear from you."
        image="/images/legal-archive-about.jpg"
      />

      <section className="section-ivory py-16 sm:py-20">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details / Editable Institution Placeholders */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-navy text-white p-8 border border-gold/30">
              <p className="text-[11px] uppercase tracking-[0.2em] text-gold font-semibold mb-2">
                Editorial Desk
              </p>
              <h2 className="font-serif text-2xl font-semibold mb-4">
                Institutional Information (Editable)
              </h2>
              <p className="text-sm text-white/75 leading-relaxed mb-6">
                Update the institutional contact placeholders below to match your university, law
                school, or academic research team details before publishing.
              </p>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-gold shrink-0 mt-1" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-gold/90">
                      Project Email (Placeholder)
                    </p>
                    <p className="text-white/90">archive.editorial@institution-example.edu</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 text-gold shrink-0 mt-1" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-gold/90">
                      Institution Name (Placeholder)
                    </p>
                    <p className="text-white/90">Centre for Constitutional &amp; Legal Research</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-gold/90">
                      Institution Address (Placeholder)
                    </p>
                    <p className="text-white/90">
                      Academic Block, Faculty of Law Campus, New Delhi, India (Editable Placeholder)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="editorial-card border border-navy/10 p-6 shadow-editorial flex items-start gap-3 text-xs text-[var(--text-primary)]/80 leading-relaxed">
              <Info className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
              <span>
                <strong>Demonstration Form Notice:</strong> This contact form validates inputs on
                the frontend and stores a demonstration record in browser{' '}
                <code className="text-navy font-medium">localStorage</code>. No actual email or
                server message delivery occurs.
              </span>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white border border-navy/10 p-8 sm:p-10 shadow-editorial">
            <h2 className="font-serif text-2xl sm:text-3xl text-navy font-semibold mb-2">
              Submit an Academic Contribution or Inquiry
            </h2>
            <p className="text-sm text-[var(--text-muted)] mb-7">
              Suggest a landmark precedent, flag a legislative update, or share editorial feedback.
            </p>

            {submitted ? (
              <div className="bg-ivory border border-gold/40 p-7 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
                <div>
                  <h3 className="font-serif text-xl text-navy font-semibold">
                    Submission Saved Locally (Demo)
                  </h3>
                  <p className="text-sm text-[var(--text-primary)]/80 mt-2">
                    Thank you, <strong>{submitted.fullName}</strong>. Your inquiry regarding{' '}
                    <em>&ldquo;{submitted.subject}&rdquo;</em> has been recorded in this browser&apos;s{' '}
                    <code>localStorage</code> for demonstration purposes (no external server delivery).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="btn-primary"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-navy mb-1.5"
                    >
                      Full Name <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 bg-ivory/40 border border-navy/20 text-sm focus:border-gold focus:bg-white focus:outline-none"
                      required
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-700 mt-1" role="alert">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-navy mb-1.5"
                    >
                      Email Address <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.edu"
                      className="w-full px-4 py-3 bg-ivory/40 border border-navy/20 text-sm focus:border-gold focus:bg-white focus:outline-none"
                      required
                    />
                    {errors.email && (
                      <p className="text-xs text-red-700 mt-1" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold uppercase tracking-[0.1em] text-navy mb-1.5"
                  >
                    Subject <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="e.g., Case citation suggestion or doctrinal note"
                    className="w-full px-4 py-3 bg-ivory/40 border border-navy/20 text-sm focus:border-gold focus:bg-white focus:outline-none"
                    required
                  />
                  {errors.subject && (
                    <p className="text-xs text-red-700 mt-1" role="alert">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-[0.1em] text-navy mb-1.5"
                  >
                    Message <span className="text-red-700">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your comments, citation details, or academic inquiry..."
                    className="w-full px-4 py-3 bg-ivory/40 border border-navy/20 text-sm focus:border-gold focus:bg-white focus:outline-none resize-y"
                    required
                  />
                  {errors.message && (
                    <p className="text-xs text-red-700 mt-1" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button type="submit" className="btn-primary px-8 py-3.5">
                  <Send className="w-4 h-4" />
                  Submit Inquiry (Demo)
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
