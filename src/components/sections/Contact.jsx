import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { Button } from '../ui/Button.jsx';
import { profile } from '../../data/profile.js';

const emailConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const configured = Object.values(emailConfig).every(Boolean);

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!configured) {
      setStatus({
        type: 'error',
        message: 'EmailJS environment variables are not configured yet.',
      });
      return;
    }

    setStatus({ type: 'loading', message: 'Sending message...' });
    try {
      await emailjs.send(emailConfig.serviceId, emailConfig.templateId, form, {
        publicKey: emailConfig.publicKey,
      });
      setStatus({ type: 'success', message: 'Message sent. Thank you!' });
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus({ type: 'error', message: 'Message could not be sent. Please email directly.' });
    }
  };

  return (
    <section id="contact" className="section-pad">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="// 07_contact"
          title="Let’s talk backend systems."
          intro="Have an opportunity, project, or engineering conversation in mind? Send a note."
        />
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="rounded-lg border border-slate-300 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/70">
            <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <a className="contact-link" href={`mailto:${profile.email}`}>
                <Mail size={18} /> {profile.email}
              </a>
              <a className="contact-link" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
                <Phone size={18} /> {profile.phone}
              </a>
              <a className="contact-link" href={profile.linkedin}>
                <Linkedin size={18} /> linkedin.com/in/dheerajdr
              </a>
              <a className="contact-link" href={profile.github}>
                <Github size={18} /> github.com/DheerajDR
              </a>
            </div>
          </aside>

          <form
            onSubmit={submit}
            className="rounded-lg border border-slate-300 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/70"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <label className="field-label">
                Name
                <input
                  className="field-input"
                  name="name"
                  value={form.name}
                  onChange={updateField}
                  required
                  autoComplete="name"
                />
              </label>
              <label className="field-label">
                Email
                <input
                  className="field-input"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={updateField}
                  required
                  autoComplete="email"
                />
              </label>
            </div>
            <label className="field-label mt-4">
              Message
              <textarea
                className="field-input min-h-36 resize-y"
                name="message"
                value={form.message}
                onChange={updateField}
                required
              />
            </label>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button as="button" type="submit" disabled={status.type === 'loading'}>
                <Send size={17} /> Send Message
              </Button>
              {status.message ? (
                <p
                  className={`text-sm ${
                    status.type === 'success' ? 'text-emerald-500' : 'text-amber-500'
                  }`}
                >
                  {status.message}
                </p>
              ) : null}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
