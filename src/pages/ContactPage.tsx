import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { SectionLabel } from '../components/ui/SectionLabel';
import { SocialLinks } from '../components/SocialLinks';
import { Toggle } from '../components/ui/Toggle';
import { ProgressButton, type ProgressButtonState } from '../components/ui/ProgressButton';
import { LiquidHeart } from '../components/ui/LiquidHeart';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';
import { Footer } from '../components/Footer';
import { ease } from '../lib/motion';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import {
  PROJECT_TYPES,
  submitContactEnquiry,
  validateContactField,
  type ContactField,
} from '../lib/contactForm';

export const ContactPage: React.FC = () => {
  const { email } = siteConfig;
  const { reduce } = useMotionPrefs();

  const [name, setName] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [callBack, setCallBack] = useState(false);
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);

  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [submitState, setSubmitState] = useState<ProgressButtonState>('idle');
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    document.title = 'Contact | Pratham Parmar';
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = email;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const handleBlur = (field: ContactField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const val =
      field === 'name'
        ? name
        : field === 'email'
        ? emailInput
        : field === 'phone'
        ? phone
        : message;
    setErrors((prev) => ({
      ...prev,
      [field]: validateContactField(field, val, callBack),
    }));
  };

  const handleCallBackToggle = (next: boolean) => {
    setCallBack(next);
    if (!next) {
      setErrors((prev) => ({ ...prev, phone: undefined }));
      setTouched((prev) => ({ ...prev, phone: false }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitState === 'loading' || submitState === 'success') return;
    setErrorMessage(null);

    const nameErr = validateContactField('name', name, callBack);
    const emailErr = validateContactField('email', emailInput, callBack);
    const phoneErr = validateContactField('phone', phone, callBack);
    const messageErr = validateContactField('message', message, callBack);

    setTouched({ name: true, email: true, phone: callBack, message: true });
    setErrors({ name: nameErr, email: emailErr, phone: phoneErr, message: messageErr });

    if (nameErr) {
      nameRef.current?.focus();
      return;
    }
    if (emailErr) {
      emailRef.current?.focus();
      return;
    }
    if (phoneErr) {
      phoneRef.current?.focus();
      return;
    }
    if (messageErr) {
      messageRef.current?.focus();
      return;
    }

    try {
      const lastSent = sessionStorage.getItem('contact_last_sent');
      if (lastSent && Date.now() - parseInt(lastSent, 10) < 60000) {
        setErrorMessage('You already sent a message a moment ago.');
        setSubmitState('error');
        return;
      }
    } catch {
      // Ignore
    }

    if (botcheck) {
      setSubmitState('success');
      return;
    }

    setSubmitState('loading');

    const result = await submitContactEnquiry({
      name,
      email: emailInput,
      phone,
      callBack,
      projectType,
      message,
    });

    if (result.ok) {
      setSubmitState('success');
    } else {
      setErrorMessage(result.error);
      setSubmitState('error');
    }
  };

  const resetForm = () => {
    setName('');
    setEmailInput('');
    setCallBack(false);
    setPhone('');
    setProjectType('');
    setMessage('');
    setErrors({});
    setTouched({});
    setSubmitState('idle');
    setIsSuccess(false);
    setErrorMessage(null);
  };

  const firstName = name.trim().split(' ')[0] || 'there';

  return (
    <main className="w-full bg-[#000000] text-white min-h-screen">
      {/* Intro Header */}
      <section className="w-full pt-[180px] pb-12 sm:pb-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          <Reveal>
            <SectionLabel className="mb-6">
              Contact
            </SectionLabel>
          </Reveal>

          <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden mb-6">
            <Reveal delay={0.1}>
              <h1 className="heading-section max-w-[960px]">
                Let's build something reliable together.
              </h1>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <p className="text-[#8a8a8a] text-[20px] leading-[1.5] max-w-[620px] font-normal">
              Tell me about your website, booking system, e-commerce store, or custom platform, and I will reply by email.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Two-column Contact Content */}
      <section className="w-full pb-20 sm:pb-28">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-8">
              <Reveal>
                <div className="bg-[#0b0b0b] border border-white/12 rounded-[26px] p-7 sm:p-8 space-y-6">
                  <div>
                    <span className="text-[13px] text-[#8a8a8a] block mb-1.5">Direct email</span>
                    <a
                      href={`mailto:${email}`}
                      className="text-[18px] sm:text-[20px] font-medium text-white hover:text-neutral-300 transition-colors break-all"
                    >
                      {email}
                    </a>
                  </div>

                  <div>
                    <Magnetic>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-live="polite"
                        className="inline-flex items-center px-5 py-2.5 rounded-full text-[14px] font-medium bg-transparent text-white border border-white/20 hover:border-[var(--red-500)] transition-colors cursor-pointer select-none"
                      >
                        <MagneticInner>{copied ? 'Copied ✓' : 'Copy email'}</MagneticInner>
                      </button>
                    </Magnetic>
                  </div>

                  <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                    <div>
                      <span className="text-[13px] text-[#8a8a8a] block mb-1">Studio</span>
                      <p className="text-[16px] font-medium text-white">Rann Studio</p>
                    </div>
                    <div>
                      <span className="text-[13px] text-[#8a8a8a] block mb-1">Location</span>
                      <p className="text-[16px] font-medium text-white">Gandhidham, Gujarat, India</p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <SocialLinks hoverAccent="red" />
                    <LiquidHeart storageKey="like-site" label="Like this site" />
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Interactive Enquiry Form */}
            <div className="lg:col-span-7">
              <Reveal delay={0.1}>
                <div className="relative bg-[#141414] border border-white/[0.08] rounded-[28px] p-6 sm:p-10">
                  <span
                    aria-hidden="true"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent 0%, rgba(255, 45, 61, 0.45) 50%, transparent 100%)',
                    }}
                    className="pointer-events-none absolute top-0 inset-x-8 h-px"
                  />
                  <AnimatePresence mode="wait">
                    {isSuccess ? (
                      <motion.div
                        key="contact-success"
                        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -14 }}
                        transition={{ duration: reduce ? 0.2 : 0.35, ease: ease.out }}
                        className="py-10 flex flex-col items-center text-center"
                      >
                        <div className="w-16 h-16 rounded-full bg-[#0b0b0b] border border-[var(--red-500)] flex items-center justify-center mb-6">
                          <svg
                            viewBox="0 0 24 24"
                            width="28"
                            height="28"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-white"
                          >
                            <path d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <h2 className="text-[28px] font-semibold text-white tracking-tight mb-3">
                          Message sent
                        </h2>
                        <p className="text-[#8a8a8a] text-[16px] leading-[1.5] max-w-[420px] mb-8">
                          Thanks, {firstName}. I'll reply to {emailInput} soon.
                        </p>
                        <button
                          type="button"
                          onClick={resetForm}
                          className="px-7 py-3.5 rounded-full bg-white text-black text-[15px] font-medium hover:bg-neutral-200 transition-colors cursor-pointer"
                        >
                          Send another message
                        </button>
                      </motion.div>
                    ) : (
                      <form onSubmit={handleSubmit} noValidate className="space-y-5">
                        {errorMessage && (
                          <div
                            aria-live="polite"
                            className="p-4 rounded-[16px] bg-red-500/10 border border-red-500/30 text-red-200 text-[14px]"
                          >
                            {errorMessage}
                          </div>
                        )}

                        <input
                          type="checkbox"
                          name="botcheck"
                          checked={botcheck}
                          onChange={(e) => setBotcheck(e.target.checked)}
                          tabIndex={-1}
                          aria-hidden="true"
                          autoComplete="off"
                          className="hidden sr-only"
                        />

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="text-[14px] text-[#8a8a8a] font-medium mb-2 block select-none">
                              Name <span className="text-white/60">*</span>
                            </label>
                            <input
                              ref={nameRef}
                              type="text"
                              value={name}
                              onChange={(e) => {
                                setName(e.target.value);
                                if (touched.name) {
                                  setErrors((prev) => ({
                                    ...prev,
                                    name: validateContactField('name', e.target.value, callBack),
                                  }));
                                }
                              }}
                              onBlur={() => handleBlur('name')}
                              placeholder="Your name"
                              className={`bg-[#0b0b0b] border ${
                                errors.name && touched.name ? 'border-red-500/60' : 'border-white/12'
                              } rounded-[16px] px-[18px] py-[16px] text-[16px] text-white placeholder:text-[#555] w-full focus:outline-none focus:border-[var(--red-400)] focus:ring-4 focus:ring-[rgba(255,45,61,0.14)] transition-all duration-250`}
                            />
                            {errors.name && touched.name && (
                              <span className="text-[14px] text-[#ff7a7a] mt-1.5 block">
                                {errors.name}
                              </span>
                            )}
                          </div>

                          <div>
                            <label className="text-[14px] text-[#8a8a8a] font-medium mb-2 block select-none">
                              Email <span className="text-white/60">*</span>
                            </label>
                            <input
                              ref={emailRef}
                              type="email"
                              value={emailInput}
                              onChange={(e) => {
                                setEmailInput(e.target.value);
                                if (touched.email) {
                                  setErrors((prev) => ({
                                    ...prev,
                                    email: validateContactField('email', e.target.value, callBack),
                                  }));
                                }
                              }}
                              onBlur={() => handleBlur('email')}
                              placeholder="you@example.com"
                              className={`bg-[#0b0b0b] border ${
                                errors.email && touched.email ? 'border-red-500/60' : 'border-white/12'
                              } rounded-[16px] px-[18px] py-[16px] text-[16px] text-white placeholder:text-[#555] w-full focus:outline-none focus:border-[var(--red-400)] focus:ring-4 focus:ring-[rgba(255,45,61,0.14)] transition-all duration-250`}
                            />
                            {errors.email && touched.email && (
                              <span className="text-[14px] text-[#ff7a7a] mt-1.5 block">
                                {errors.email}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-4 py-1">
                          <span className="text-[15px] text-[#d6d6d6] select-none">
                            I'd like a call back
                          </span>
                          <Toggle
                            checked={callBack}
                            onChange={handleCallBackToggle}
                            label="I'd like a call back"
                          />
                        </div>

                        <AnimatePresence initial={false}>
                          {callBack && (
                            <motion.div
                              key="page-phone-reveal"
                              initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                              animate={
                                reduce
                                  ? { opacity: 1, transition: { duration: 0.2 } }
                                  : { height: 'auto', opacity: 1, transition: { duration: 0.35, ease: ease.out } }
                              }
                              exit={
                                reduce
                                  ? { opacity: 0, transition: { duration: 0.2 } }
                                  : { height: 0, opacity: 0, transition: { duration: 0.35, ease: ease.out } }
                              }
                              className="overflow-hidden"
                            >
                              <div className="pt-1 pb-1">
                                <label className="text-[14px] text-[#8a8a8a] font-medium mb-2 block select-none">
                                  Phone or WhatsApp <span className="text-white/60">*</span>
                                </label>
                                <input
                                  ref={phoneRef}
                                  type="tel"
                                  required={callBack}
                                  value={phone}
                                  onChange={(e) => {
                                    setPhone(e.target.value);
                                    if (touched.phone) {
                                      setErrors((prev) => ({
                                        ...prev,
                                        phone: validateContactField('phone', e.target.value, true),
                                      }));
                                    }
                                  }}
                                  onBlur={() => handleBlur('phone')}
                                  placeholder="+91 98765 43210"
                                  className={`bg-[#0b0b0b] border ${
                                    errors.phone && touched.phone ? 'border-red-500/60' : 'border-white/12'
                                  } rounded-[16px] px-[18px] py-[16px] text-[16px] text-white placeholder:text-[#555] w-full focus:outline-none focus:border-[var(--red-400)] focus:ring-4 focus:ring-[rgba(255,45,61,0.14)] transition-all duration-250`}
                                />
                                {errors.phone && touched.phone && (
                                  <span className="text-[14px] text-[#ff7a7a] mt-1.5 block">
                                    {errors.phone}
                                  </span>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <div>
                          <label className="text-[14px] text-[#8a8a8a] font-medium mb-2 block select-none">
                            What do you need? <span className="text-[#555] font-normal">(optional)</span>
                          </label>
                          <div className="flex flex-wrap gap-2.5 pt-1 pb-1">
                            {PROJECT_TYPES.map((type) => {
                              const isSelected = projectType === type;
                              return (
                                <button
                                  key={type}
                                  type="button"
                                  onClick={() => setProjectType(isSelected ? '' : type)}
                                  className={`px-4 py-2.5 rounded-full text-[14px] font-medium border transition-all duration-200 cursor-pointer select-none ${
                                    isSelected
                                      ? 'bg-[var(--red-500)] text-white border-[var(--red-500)] shadow-sm scale-[1.02]'
                                      : 'bg-[#0b0b0b] text-[#a8a8a8] border-white/12 hover:border-[rgba(255,45,61,0.45)] hover:text-white'
                                  }`}
                                >
                                  {type}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <label className="text-[14px] text-[#8a8a8a] font-medium mb-2 block select-none">
                            Message <span className="text-white/60">*</span>
                          </label>
                          <textarea
                            ref={messageRef}
                            rows={5}
                            value={message}
                            onChange={(e) => {
                              setMessage(e.target.value);
                              if (touched.message) {
                                setErrors((prev) => ({
                                  ...prev,
                                  message: validateContactField('message', e.target.value, callBack),
                                }));
                              }
                            }}
                            onBlur={() => handleBlur('message')}
                            placeholder="Briefly describe your project, timeline, and goals..."
                            className={`bg-[#0b0b0b] border ${
                              errors.message && touched.message ? 'border-red-500/60' : 'border-white/12'
                            } rounded-[16px] px-[18px] py-[16px] text-[16px] text-white placeholder:text-[#555] w-full focus:outline-none focus:border-[var(--red-400)] focus:ring-4 focus:ring-[rgba(255,45,61,0.14)] transition-all duration-250 resize-none`}
                          />
                          {errors.message && touched.message && (
                            <span className="text-[14px] text-[#ff7a7a] mt-1.5 block">
                              {errors.message}
                            </span>
                          )}
                        </div>

                        <div className="pt-2">
                          <ProgressButton
                            state={submitState}
                            label="Send message"
                            onSuccessComplete={() => setIsSuccess(true)}
                            onErrorComplete={() => setSubmitState('idle')}
                          />
                        </div>
                      </form>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default ContactPage;
