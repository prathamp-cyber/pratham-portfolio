import React, { createContext, useContext, useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import ReactDOM from 'react-dom';
import { motion, AnimatePresence, useDragControls } from 'framer-motion';
import { useLenis } from './LenisContext';
import { useMotionPrefs } from './MotionPrefsContext';
import { siteConfig } from '../data/siteConfig';
import { lockDocumentScroll } from '../lib/scrollLock';
import { ease, duration } from '../lib/motion';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';
import { Toggle } from '../components/ui/Toggle';
import { MailLink } from '../components/ui/MailLink';
import { ProgressButton, type ProgressButtonState } from '../components/ui/ProgressButton';
import {
  PROJECT_TYPES,
  submitContactEnquiry,
  validateContactField,
  type ContactField,
} from '../lib/contactForm';

export type ModalOrigin = HTMLElement | DOMRect | null | undefined;

export interface ContactModalPreset {
  projectType?: string;
  message?: string;
}

interface ContactModalContextType {
  isOpen: boolean;
  open: (origin?: ModalOrigin, preset?: ContactModalPreset) => void;
  close: () => void;
}

const ContactModalContext = createContext<ContactModalContextType>({
  isOpen: false,
  open: () => {},
  close: () => {},
});

export const useContactModal = () => useContext(ContactModalContext);

function extractOriginRect(origin?: ModalOrigin): DOMRect | null {
  if (!origin) return null;
  if (typeof (origin as HTMLElement).getBoundingClientRect === 'function') {
    return (origin as HTMLElement).getBoundingClientRect();
  }
  if ('left' in origin && 'top' in origin && 'width' in origin && 'height' in origin) {
    return origin as DOMRect;
  }
  return null;
}

export const ContactModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPanelAnimating, setIsPanelAnimating] = useState(false);
  const [viewportMaxHeight, setViewportMaxHeight] = useState<number | null>(null);
  const lenis = useLenis();
  const { reduce, isMobile } = useMotionPrefs();
  const dragControls = useDragControls();

  const openerRef = useRef<HTMLElement | null>(null);
  const originRectRef = useRef<DOMRect | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [callBack, setCallBack] = useState(false);
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);

  // Status & Validation State
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [submitState, setSubmitState] = useState<ProgressButtonState>('idle');
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Field Refs for Auto Focus & Focus Trap
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);
  const modalPanelRef = useRef<HTMLDivElement>(null);

  const open = useCallback((origin?: ModalOrigin, preset?: ContactModalPreset) => {
    const rect = extractOriginRect(origin);
    originRectRef.current = rect;

    if (origin && typeof (origin as HTMLElement).focus === 'function') {
      openerRef.current = origin as HTMLElement;
    } else {
      openerRef.current = document.activeElement as HTMLElement | null;
    }

    if (preset?.projectType) {
      const target = preset.projectType.trim().toLowerCase();
      const matched = PROJECT_TYPES.find((type) => type.toLowerCase() === target);
      if (matched) {
        setProjectType(matched);
      }
    }

    if (preset?.message) {
      const presetMsg = preset.message;
      setMessage((prev) => (prev.trim() === '' ? presetMsg : prev));
      setErrors((prev) => ({ ...prev, message: undefined }));
      setTouched((prev) => ({ ...prev, message: false }));
    }

    setSubmitState('idle');
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    if (window.location.hash === '#contact') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  const resetForm = () => {
    setName('');
    setEmail('');
    setCallBack(false);
    setPhone('');
    setProjectType('');
    setMessage('');
    setBotcheck(false);
    setErrors({});
    setTouched({});
    setSubmitState('idle');
    setIsSuccess(false);
    setErrorMessage(null);
  };

  useLayoutEffect(() => {
    const panel = modalPanelRef.current;
    if (!isOpen || !panel) return;

    if (reduce || isMobile || !originRectRef.current) {
      panel.style.setProperty('--modal-origin', '50% 50%');
      return;
    }

    const panelRect = panel.getBoundingClientRect();
    const unscaledWidth = panel.offsetWidth || panelRect.width;
    const unscaledHeight = panel.offsetHeight || panelRect.height;

    const panelCenterX = panelRect.left + panelRect.width / 2;
    const panelCenterY = panelRect.top + panelRect.height / 2;
    const panelLeft = panelCenterX - unscaledWidth / 2;
    const panelTop = panelCenterY - unscaledHeight / 2;

    const triggerRect = originRectRef.current;
    const triggerCenterX = triggerRect.left + triggerRect.width / 2;
    const triggerCenterY = triggerRect.top + triggerRect.height / 2;

    const ox = triggerCenterX - panelLeft;
    const oy = triggerCenterY - panelTop;

    panel.style.setProperty('--modal-origin', `${ox}px ${oy}px`);
  }, [isOpen, reduce, isMobile]);

  useEffect(() => {
    if (!isOpen || !isMobile || typeof window === 'undefined') {
      setViewportMaxHeight(null);
      return;
    }

    const updateHeight = () => {
      const vvHeight = window.visualViewport?.height ?? window.innerHeight;
      setViewportMaxHeight(Math.max(260, Math.floor(vvHeight - 12)));
    };

    updateHeight();
    const vv = window.visualViewport;
    vv?.addEventListener('resize', updateHeight);
    window.addEventListener('resize', updateHeight);

    return () => {
      vv?.removeEventListener('resize', updateHeight);
      window.removeEventListener('resize', updateHeight);
    };
  }, [isOpen, isMobile]);

  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#contact') {
        open(null);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, [open]);

  useEffect(() => {
    if (isOpen) {
      if (lenis) lenis.stop();
      const unlock = lockDocumentScroll();

      const timer = setTimeout(() => {
        if (!isMobile) {
          nameInputRef.current?.focus();
        }
      }, 50);

      return () => {
        clearTimeout(timer);
        if (lenis) lenis.start();
        unlock();
      };
    } else {
      if (lenis) lenis.start();
      if (openerRef.current) {
        openerRef.current.focus();
      }
    }
  }, [isOpen, lenis, isMobile]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }

      if (e.key === 'Tab' && modalPanelRef.current) {
        const focusables = modalPanelRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input:not([tabindex="-1"]), select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const firstElement = focusables[0];
        const lastElement = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, close]);

  const handleBlur = (field: ContactField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const val =
      field === 'name'
        ? name
        : field === 'email'
        ? email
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
    const emailErr = validateContactField('email', email, callBack);
    const phoneErr = validateContactField('phone', phone, callBack);
    const messageErr = validateContactField('message', message, callBack);

    setTouched({ name: true, email: true, phone: callBack, message: true });
    setErrors({ name: nameErr, email: emailErr, phone: phoneErr, message: messageErr });

    if (nameErr) {
      nameInputRef.current?.focus();
      return;
    }
    if (emailErr) {
      emailInputRef.current?.focus();
      return;
    }
    if (phoneErr) {
      phoneInputRef.current?.focus();
      return;
    }
    if (messageErr) {
      messageInputRef.current?.focus();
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
      email,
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

  const handleCloseModal = () => {
    close();
    if (isSuccess) {
      setTimeout(() => {
        resetForm();
      }, 300);
    }
  };

  const handleFieldFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!isMobile) return;
    const target = e.currentTarget;
    window.setTimeout(() => {
      target.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
    }, 120);
  };

  const firstName = name.trim().split(' ')[0] || 'there';

  return (
    <ContactModalContext.Provider value={{ isOpen, open, close }}>
      {children}
      {typeof document !== 'undefined' &&
        ReactDOM.createPortal(
          <AnimatePresence>
            {isOpen && (
              <div
                className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto overscroll-contain pointer-events-auto"
                data-lenis-prevent
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0.2 : 0.3, ease: ease.out }}
                  onClick={handleCloseModal}
                  className="fixed inset-0 bg-black/70 backdrop-blur-[6px] lg:backdrop-blur-[10px]"
                />

                <motion.div
                  ref={modalPanelRef}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="contact-modal-title"
                  drag={isMobile && !reduce ? 'y' : false}
                  dragControls={dragControls}
                  dragListener={false}
                  dragConstraints={{ top: 0, bottom: 0 }}
                  dragElastic={{ top: 0, bottom: 0.6 }}
                  onDragEnd={(_, info) => {
                    if (isMobile && (info.offset.y > 120 || info.velocity.y > 600)) {
                      handleCloseModal();
                    }
                  }}
                  initial={
                    reduce
                      ? { opacity: 0 }
                      : isMobile
                      ? { y: '100%' }
                      : { opacity: 0, scale: 0.88 }
                  }
                  animate={
                    reduce
                      ? { opacity: 1, transition: { duration: 0.2 } }
                      : isMobile
                      ? {
                          y: 0,
                          transition: { duration: 0.5, ease: ease.out },
                        }
                      : {
                          opacity: 1,
                          scale: 1,
                          transition: { duration: duration.base, ease: ease.out },
                        }
                  }
                  exit={
                    reduce
                      ? { opacity: 0, transition: { duration: 0.2 } }
                      : isMobile
                      ? {
                          y: '100%',
                          transition: { duration: 0.3, ease: ease.out },
                        }
                      : {
                          opacity: 0,
                          scale: 0.88,
                          transition: { duration: 0.3, ease: ease.out },
                        }
                  }
                  onAnimationStart={() => setIsPanelAnimating(true)}
                  onAnimationComplete={() => setIsPanelAnimating(false)}
                  style={{
                    transformOrigin: 'var(--modal-origin, 50% 50%)',
                    willChange: isPanelAnimating ? 'transform, opacity' : 'auto',
                    maxHeight:
                      isMobile && viewportMaxHeight
                        ? `min(92dvh, ${viewportMaxHeight}px)`
                        : undefined,
                  }}
                  className="relative z-10 w-full sm:w-[calc(100%-32px)] sm:max-w-[640px] bg-[#141414] border border-white/[0.08] rounded-t-[28px] rounded-b-none sm:rounded-[32px] px-[var(--page-x)] pt-[8px] pb-[calc(24px+env(safe-area-inset-bottom,0px))] sm:p-10 max-h-[92dvh] sm:max-h-[calc(100svh-48px)] flex flex-col overflow-hidden sm:block sm:overflow-y-auto overscroll-contain text-white shadow-2xl sm:my-auto"
                >
                  {/* Top Red Hairline */}
                  <span
                    aria-hidden="true"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent 0%, rgba(255, 45, 61, 0.45) 50%, transparent 100%)',
                    }}
                    className="pointer-events-none absolute top-0 inset-x-8 h-px z-20"
                  />

                  {/* Mobile Bottom-Sheet Drag Handle */}
                  <div
                    onPointerDown={(e) => {
                      if (isMobile && !reduce) dragControls.start(e);
                    }}
                    style={{ touchAction: 'none' }}
                    className="sm:hidden shrink-0 pt-1 pb-3 flex items-center justify-center cursor-grab active:cursor-grabbing"
                  >
                    <span
                      aria-hidden="true"
                      className="block w-[40px] h-[4px] rounded-full bg-white/25"
                    />
                  </div>

                  <div className="absolute top-5 right-[var(--page-x)] sm:top-8 sm:right-8 z-20">
                    <Magnetic>
                      <button
                        onClick={handleCloseModal}
                        aria-label="Close modal"
                        className="touch-press w-[44px] h-[44px] rounded-full border border-white/15 flex items-center justify-center text-white hover:bg-[var(--red-500)] hover:border-[var(--red-500)] hover:text-white transition-all duration-300 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)]"
                      >
                        <MagneticInner>
                          <svg
                            viewBox="0 0 24 24"
                            width="20"
                            height="20"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M18 6L6 18M6 6l12 12" />
                          </svg>
                        </MagneticInner>
                      </button>
                    </Magnetic>
                  </div>

                  <div
                    data-lenis-prevent
                    className="flex-1 min-h-0 overflow-y-auto overscroll-contain sm:overflow-visible"
                  >
                    <AnimatePresence mode="wait">
                      {isSuccess ? (
                        <motion.div
                          key="success"
                          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16 }}
                          transition={{ duration: reduce ? 0.2 : 0.35, ease: ease.out }}
                          className="py-8 flex flex-col items-center text-center select-none"
                        >
                          <div className="w-20 h-20 rounded-full bg-[#0b0b0b] border border-[var(--red-500)] flex items-center justify-center mb-6 relative">
                            <motion.svg
                              viewBox="0 0 52 52"
                              className="w-12 h-12 text-white"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3"
                            >
                              <motion.path
                                d="M14 27l8 8 16-16"
                                initial={{ pathLength: reduce ? 1 : 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: reduce ? 0.2 : 0.6, ease: ease.out }}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </motion.svg>
                          </div>

                          <h3 className="text-[28px] font-semibold text-white tracking-tight mb-3">
                            Message sent
                          </h3>
                          <p className="text-[#8a8a8a] text-[16px] leading-[1.5] max-w-[420px] mb-8 font-normal">
                            Thanks, {firstName}. I'll reply to {email} soon.
                          </p>

                          <button
                            onClick={handleCloseModal}
                            className="touch-press min-h-[48px] px-8 py-4 rounded-full bg-white text-black text-[16px] font-medium hover:bg-neutral-200 transition-colors cursor-pointer select-none"
                          >
                            Close
                          </button>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="form"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: reduce ? 0.2 : duration.fast, ease: ease.out }}
                        >
                          <div
                            onPointerDown={(e) => {
                              if (isMobile && !reduce) dragControls.start(e);
                            }}
                            className="pr-14"
                          >
                            <h2
                              id="contact-modal-title"
                              className="text-[clamp(28px,7vw,44px)] sm:text-[clamp(32px,3.5vw,44px)] font-semibold text-white tracking-[-0.03em] leading-tight mb-2"
                            >
                              Let's talk
                            </h2>
                            <p className="text-[#8a8a8a] text-[15px] sm:text-[16px] leading-[1.5] mb-3 font-normal">
                              Tell me a little about your project and I'll reply to you by email.
                            </p>
                          </div>

                          <MailLink
                            variant="stacked"
                            leadIn="Or email me directly at"
                            className="mb-6"
                          />

                          {errorMessage && (
                            <div
                              aria-live="polite"
                              className="mb-6 p-4 rounded-[16px] bg-red-500/10 border border-red-500/30 text-red-200 text-[14px] leading-relaxed"
                            >
                              {errorMessage.includes(siteConfig.email) ? (
                                <span>
                                  Something went wrong. Please try again, or email me directly at{' '}
                                  <a
                                    href={`mailto:${siteConfig.email}`}
                                    className="underline text-white font-medium hover:text-neutral-300"
                                  >
                                    {siteConfig.email}
                                  </a>
                                </span>
                              ) : (
                                errorMessage
                              )}
                            </div>
                          )}

                          <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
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
                                  ref={nameInputRef}
                                  type="text"
                                  autoComplete="name"
                                  enterKeyHint="next"
                                  value={name}
                                  onFocus={handleFieldFocus}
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
                                  } rounded-[16px] h-[52px] sm:h-auto px-[18px] py-3 sm:py-[16px] text-[16px] text-white placeholder:text-[#555] w-full focus:outline-none focus:border-[var(--red-400)] focus:ring-4 focus:ring-[rgba(255,45,61,0.14)] transition-all duration-250`}
                                />
                                {errors.name && touched.name && (
                                  <span className="text-[14px] text-[#ff7a7a] mt-1.5 font-normal block">
                                    {errors.name}
                                  </span>
                                )}
                              </div>

                              <div>
                                <label className="text-[14px] text-[#8a8a8a] font-medium mb-2 block select-none">
                                  Email <span className="text-white/60">*</span>
                                </label>
                                <input
                                  ref={emailInputRef}
                                  type="email"
                                  inputMode="email"
                                  autoComplete="email"
                                  enterKeyHint="next"
                                  value={email}
                                  onFocus={handleFieldFocus}
                                  onChange={(e) => {
                                    setEmail(e.target.value);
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
                                  } rounded-[16px] h-[52px] sm:h-auto px-[18px] py-3 sm:py-[16px] text-[16px] text-white placeholder:text-[#555] w-full focus:outline-none focus:border-[var(--red-400)] focus:ring-4 focus:ring-[rgba(255,45,61,0.14)] transition-all duration-250`}
                                />
                                {errors.email && touched.email && (
                                  <span className="text-[14px] text-[#ff7a7a] mt-1.5 font-normal block">
                                    {errors.email}
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center justify-between gap-4 py-1">
                              <span className="text-[15px] text-[#d6d6d6] font-normal select-none">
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
                                  key="callback-phone"
                                  initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                                  animate={
                                    reduce
                                      ? { opacity: 1, transition: { duration: 0.2 } }
                                      : {
                                          height: 'auto',
                                          opacity: 1,
                                          transition: { duration: 0.35, ease: ease.out },
                                        }
                                  }
                                  exit={
                                    reduce
                                      ? { opacity: 0, transition: { duration: 0.2 } }
                                      : {
                                          height: 0,
                                          opacity: 0,
                                          transition: { duration: 0.35, ease: ease.out },
                                        }
                                  }
                                  className="overflow-hidden"
                                >
                                  <div className="pt-1 pb-1">
                                    <label className="text-[14px] text-[#8a8a8a] font-medium mb-2 block select-none">
                                      Phone or WhatsApp <span className="text-white/60">*</span>
                                    </label>
                                    <input
                                      ref={phoneInputRef}
                                      type="tel"
                                      inputMode="tel"
                                      autoComplete="tel"
                                      enterKeyHint="next"
                                      required={callBack}
                                      value={phone}
                                      onFocus={handleFieldFocus}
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
                                      placeholder="+1 (555) 000-0000"
                                      className={`bg-[#0b0b0b] border ${
                                        errors.phone && touched.phone ? 'border-red-500/60' : 'border-white/12'
                                      } rounded-[16px] h-[52px] sm:h-auto px-[18px] py-3 sm:py-[16px] text-[16px] text-white placeholder:text-[#555] w-full focus:outline-none focus:border-[var(--red-400)] focus:ring-4 focus:ring-[rgba(255,45,61,0.14)] transition-all duration-250`}
                                    />
                                    {errors.phone && touched.phone && (
                                      <span className="text-[14px] text-[#ff7a7a] mt-1.5 font-normal block">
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
                              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 pt-1 pb-1">
                                {PROJECT_TYPES.map((type) => {
                                  const isSelected = projectType === type;
                                  return (
                                    <button
                                      key={type}
                                      type="button"
                                      onClick={() => setProjectType(isSelected ? '' : type)}
                                      className={`touch-press min-h-[48px] sm:min-h-0 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full text-[14px] font-medium border transition-all duration-200 cursor-pointer select-none flex items-center justify-center text-center ${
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
                                ref={messageInputRef}
                                rows={4}
                                enterKeyHint="send"
                                value={message}
                                onFocus={handleFieldFocus}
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
                                } rounded-[16px] px-[18px] py-[14px] sm:py-[16px] text-[16px] text-white placeholder:text-[#555] w-full focus:outline-none focus:border-[var(--red-400)] focus:ring-4 focus:ring-[rgba(255,45,61,0.14)] transition-all duration-250 resize-none`}
                              />
                              {errors.message && touched.message && (
                                <span className="text-[14px] text-[#ff7a7a] mt-1.5 font-normal block">
                                  {errors.message}
                                </span>
                              )}
                            </div>

                            <div className="sticky bottom-0 z-10 sm:static pt-2 bg-[#141414]">
                              <span
                                aria-hidden="true"
                                style={{
                                  background:
                                    'linear-gradient(to top, #141414 0%, transparent 100%)',
                                }}
                                className="sm:hidden pointer-events-none absolute -top-[24px] inset-x-0 h-[24px]"
                              />
                              <ProgressButton
                                state={submitState}
                                label="Send message"
                                onSuccessComplete={() => setIsSuccess(true)}
                                onErrorComplete={() => setSubmitState('idle')}
                              />
                            </div>
                          </form>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </ContactModalContext.Provider>
  );
};
