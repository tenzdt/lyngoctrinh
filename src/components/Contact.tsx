'use client';

import { ArrowUpRight, Loader2, Mail, Phone } from 'lucide-react';
import { FormEvent, useRef, useState, type ReactNode } from 'react';
import {
  CONTACT_FORM_SCRIPT_URL,
  CONTACT_INFO,
  FORM_RECIPIENT_EMAIL,
} from '../data/constants';
import Reveal from './Reveal';

type FormFields = {
  fullName: string;
  email: string;
  phone: string;
  title: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormFields, string>>;

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

const INITIAL_FORM: FormFields = {
  fullName: '',
  email: '',
  phone: '',
  title: '',
  message: '',
};

function validateForm(fields: FormFields): FormErrors {
  const errors: FormErrors = {};

  if (!fields.fullName.trim()) {
    errors.fullName = 'Vui lòng nhập họ tên.';
  }

  if (!fields.email.trim()) {
    errors.email = 'Vui lòng nhập email.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = 'Email không hợp lệ.';
  }

  if (!fields.message.trim()) {
    errors.message = 'Vui lòng nhập nội dung.';
  } else if (fields.message.trim().length < 10) {
    errors.message = 'Nội dung cần ít nhất 10 ký tự.';
  }

  return errors;
}

function FormField({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="contact-label">
        {label}
        {required && (
          <span className="text-accent ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-accent" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function ContactInfoCard({
  href,
  icon: Icon,
  value,
}: {
  href: string;
  icon: typeof Mail;
  value: string;
}) {
  return (
    <a
      href={href}
      className="contact-info-card group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-deep"
    >
      <span className="contact-info-icon" aria-hidden="true">
        <Icon size={20} strokeWidth={2} className="text-accent" />
      </span>
      <span className="font-medium text-cream/85 group-hover:text-cream transition-colors duration-200 break-all">
        {value}
      </span>
    </a>
  );
}

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState<FormFields>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const updateField = (key: keyof FormFields, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      return;
    }

    const formElement = formRef.current;
    if (!formElement) return;

    if (!CONTACT_FORM_SCRIPT_URL?.trim()) {
      setStatus('error');
      return;
    }

    setErrors({});
    setStatus('submitting');

    try {
      const formData = new FormData(formElement);

      await fetch(CONTACT_FORM_SCRIPT_URL, {
        method: 'POST',
        body: formData,
        mode: 'no-cors',
      });

      setStatus('success');
      setForm(INITIAL_FORM);
      formElement.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-20 md:py-28 bg-brand-deep text-cream border-t border-cream/10"
    >
      <div className="pointer-events-none absolute inset-0 ambient-contact" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
          <div className="lg:col-span-8">
            <Reveal>
              <div className="contact-panel p-8 md:p-10 lg:p-12">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent mb-4">
                  Liên hệ
                </p>
                <h2
                  id="contact-heading"
                  className="font-display font-black text-[clamp(1.75rem,4vw,2.5rem)] tracking-tight text-cream leading-tight mb-3"
                >
                  Gửi thông tin liên hệ
                </h2>
                <p className="text-sm md:text-base text-cream/55 font-medium mb-10 max-w-prose">
                  Điền form bên dưới — thông tin sẽ được gửi trực tiếp qua email.
                </p>

                <form
                  id="contactForm"
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  noValidate
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <FormField id="fullName" label="Họ tên" required error={errors.fullName}>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        className="contact-input"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      />
                    </FormField>

                    <FormField id="email" label="Email" required error={errors.email}>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        className="contact-input"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                      />
                    </FormField>

                    <FormField id="phone" label="Số điện thoại" error={errors.phone}>
                      <input
                        id="phone"
                        name="phone"
                        type="text"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        className="contact-input"
                      />
                    </FormField>

                    <FormField id="title" label="Tiêu đề" error={errors.title}>
                      <input
                        id="title"
                        name="title"
                        type="text"
                        value={form.title}
                        onChange={(e) => updateField('title', e.target.value)}
                        className="contact-input"
                      />
                    </FormField>
                  </div>

                  <FormField id="message" label="Nội dung" required error={errors.message}>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      className="contact-input contact-textarea resize-y min-h-[120px]"
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                    />
                  </FormField>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="contact-submit-btn"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                          Đang gửi...
                        </>
                      ) : (
                        <>
                          Gửi thông tin
                          <ArrowUpRight size={18} strokeWidth={2.25} aria-hidden="true" />
                        </>
                      )}
                    </button>
                    <p className="text-xs text-cream/40 font-medium">
                      Gửi tới {FORM_RECIPIENT_EMAIL}
                    </p>
                  </div>

                  {status === 'success' && (
                    <p className="text-sm text-cream/80 font-medium" role="status">
                      Gửi thông tin thành công. Cảm ơn bạn đã liên hệ.
                    </p>
                  )}
                  {status === 'error' && (
                    <p className="text-sm text-accent font-medium" role="alert">
                      Có lỗi xảy ra, vui lòng thử lại hoặc email trực tiếp.
                    </p>
                  )}
                </form>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4">
            <Reveal delay={120}>
              <ContactInfoCard
                href={`mailto:${CONTACT_INFO.email}`}
                icon={Mail}
                value={CONTACT_INFO.email}
              />
            </Reveal>
            <Reveal delay={200}>
              <ContactInfoCard
                href={`tel:${CONTACT_INFO.phone}`}
                icon={Phone}
                value={CONTACT_INFO.phone}
              />
            </Reveal>
            <Reveal delay={280}>
              <div className="contact-info-card pointer-events-none">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-cream/40 mb-2">
                  Địa chỉ
                </p>
                <p className="font-medium text-cream/75 leading-relaxed text-sm">
                  {CONTACT_INFO.address}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
