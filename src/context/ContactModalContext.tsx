import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLenis } from './LenisContext';

interface ContactModalContextType {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const ContactModalContext = createContext<ContactModalContextType>({
  isOpen: false,
  open: () => {},
  close: () => {},
});

export const useContactModal = () => useContext(ContactModalContext);

const PROJECT_TYPES = [
  'Website',
  'Web app',
  'E-commerce store',
  'Booking system',
  'Mobile app',
  'Something else',
];

export const ContactModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const lenis = useLenis();
  const openerRef = useRef<HTMLElement | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);

  // Status & Validation State
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [touched, setTouched] = useState<{ name?: boolean; email?: boolean; message?: boolean }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Field Refs for Auto Focus & Focus Trap
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);
  const modalPanelRef = useRef<HTMLDivElement>(null);

  const open = () => {
    openerRef.current = document.activeElement as HTMLElement;
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
    if (window.location.hash === '#contact') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setProjectType('');
    setMessage('');
    setBotcheck(false);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
    setIsSuccess(false);
    setErrorMessage(null);
  };

  // Hash #contact listener
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#contact') {
        open();
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  // Lock page scroll & handle focus management when modal state changes
  useEffect(() => {
    if (isOpen) {
      if (lenis) lenis.stop();
      document.body.style.overflow = 'hidden';

      const timer = setTimeout(() => {
        nameInputRef.current?.focus();
      }, 50);

      return () => clearTimeout(timer);
    } else {
      if (lenis) lenis.start();
      document.body.style.overflow = '';
      if (openerRef.current) {
        openerRef.current.focus();
      }
    }
  }, [isOpen, lenis]);

  // Keyboard navigation: Escape key & Focus Trap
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
  }, [isOpen]);

  // Validation functions
  const validateField = (field: 'name' | 'email' | 'message', value: string) => {
    const trimmed = value.trim();
    if (field === 'name') {
      if (!trimmed) return 'Please enter your name.';
    }
    if (field === 'email') {
      if (!trimmed) return 'Please enter your email address.';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(trimmed)) return 'Please enter a valid email address.';
    }
    if (field === 'message') {
      if (!trimmed) return 'Please enter a message.';
      if (trimmed.length < 10) return 'Please enter a message of at least 10 characters.';
    }
    return undefined;
  };

  const handleBlur = (field: 'name' | 'email' | 'message') => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const val = field === 'name' ? name : field === 'email' ? email : message;
    const err = validateField(field, val);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const nameErr = validateField('name', name);
    const emailErr = validateField('email', email);
    const messageErr = validateField('message', message);

    setTouched({ name: true, email: true, message: true });
    setErrors({ name: nameErr, email: emailErr, message: messageErr });

    if (nameErr) {
      nameInputRef.current?.focus();
      return;
    }
    if (emailErr) {
      emailInputRef.current?.focus();
      return;
    }
    if (messageErr) {
      messageInputRef.current?.focus();
      return;
    }

    // Rate Limiting Check (60 seconds)
    try {
      const lastSent = sessionStorage.getItem('contact_last_sent');
      if (lastSent) {
        const timePassed = Date.now() - parseInt(lastSent, 10);
        if (timePassed < 60000) {
          setErrorMessage('You already sent a message a moment ago.');
          return;
        }
      }
    } catch (err) {
      // Ignore sessionStorage errors
    }

    // Honeypot check: silently pretend success if botcheck is checked
    if (botcheck) {
      setIsSuccess(true);
      return;
    }

    setIsSubmitting(true);

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;

    if (!accessKey || accessKey.trim() === '') {
      console.warn('VITE_WEB3FORMS_KEY is missing or empty. Falling back to mailto link.');
      const mailtoSubject = encodeURIComponent(`New portfolio enquiry from ${name.trim()}`);
      const mailtoBody = encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${email.trim()}\nPhone: ${phone.trim()}\nProject Type: ${projectType}\n\nMessage:\n${message.trim()}`
      );
      window.open(`mailto:prathamyatharoop@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`);
      setIsSubmitting(false);
      setIsSuccess(true);
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New portfolio enquiry from ${name.trim()}`,
          from_name: 'Portfolio Contact Form',
          replyto: email.trim(),
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || '',
          project_type: projectType || '',
          message: message.trim(),
          botcheck: '',
        }),
      });

      const data = await response.json();

      if (response.ok && data.success === true) {
        try {
          sessionStorage.setItem('contact_last_sent', Date.now().toString());
        } catch (err) {
          // Ignore
        }
        setIsSuccess(true);
      } else {
        setErrorMessage(
          'Something went wrong. Please try again, or email me directly at prathamyatharoop@gmail.com'
        );
      }
    } catch (err) {
      setErrorMessage(
        'Something went wrong. Please try again, or email me directly at prathamyatharoop@gmail.com'
      );
    } finally {
      setIsSubmitting(false);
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

  const firstName = name.trim().split(' ')[0] || 'there';

  return (
    <ContactModalContext.Provider value={{ isOpen, open, close }}>
      {children}
      {typeof document !== 'undefined' &&
        ReactDOM.createPortal(
          <AnimatePresence>
            {isOpen && (
              <div
                className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 overflow-y-auto pointer-events-auto"
                data-lenis-prevent
              >
                {/* Backdrop with 10px blur */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  onClick={handleCloseModal}
                  className="fixed inset-0 bg-black/70 backdrop-blur-[10px]"
                />

                {/* Modal Panel Container */}
                <motion.div
                  ref={modalPanelRef}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="contact-modal-title"
                  initial={{ opacity: 0, scale: 0.96, y: 24 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 24 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 max-w-[640px] w-[calc(100%-32px)] bg-[#141414] border border-white/[0.08] rounded-[32px] p-6 sm:p-10 max-h-[calc(100svh-48px)] overflow-y-auto text-white shadow-2xl my-auto"
                >
                  {/* Close Button (44px Circle) */}
                  <button
                    onClick={handleCloseModal}
                    aria-label="Close modal"
                    className="absolute top-6 right-6 sm:top-8 sm:right-8 w-[44px] h-[44px] rounded-full border border-white/15 flex items-center justify-center text-white hover:bg-white hover:border-white hover:text-black transition-all duration-300 cursor-pointer select-none z-20"
                  >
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
                  </button>

                  <AnimatePresence mode="wait">
                    {isSuccess ? (
                      /* Success View */
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        transition={{ duration: 0.35 }}
                        className="py-8 flex flex-col items-center text-center select-none"
                      >
                        {/* Animated Check Circle */}
                        <div className="w-20 h-20 rounded-full border-2 border-white/20 flex items-center justify-center mb-6 relative">
                          <motion.svg
                            viewBox="0 0 52 52"
                            className="w-12 h-12 text-white"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                          >
                            <motion.path
                              d="M14 27l8 8 16-16"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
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
                          className="px-8 py-4 rounded-full bg-white text-black text-[16px] font-medium hover:bg-neutral-200 transition-colors cursor-pointer select-none"
                        >
                          Close
                        </button>
                      </motion.div>
                    ) : (
                      /* Form View */
                      <motion.div
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        {/* Title & Subtitle */}
                        <div className="pr-12">
                          <h2
                            id="contact-modal-title"
                            className="text-[clamp(32px,3.5vw,44px)] font-semibold text-white tracking-[-0.03em] leading-tight mb-2"
                          >
                            Let's talk
                          </h2>
                          <p className="text-[#8a8a8a] text-[16px] leading-[1.5] mb-8 font-normal">
                            Tell me a little about your project and I'll reply to you by email.
                          </p>
                        </div>

                        {/* Error Banner */}
                        {errorMessage && (
                          <div
                            aria-live="polite"
                            className="mb-6 p-4 rounded-[16px] bg-red-500/10 border border-red-500/30 text-red-200 text-[14px] leading-relaxed"
                          >
                            {errorMessage.includes('prathamyatharoop@gmail.com') ? (
                              <span>
                                Something went wrong. Please try again, or email me directly at{' '}
                                <a
                                  href="mailto:prathamyatharoop@gmail.com"
                                  className="underline text-white font-medium hover:text-neutral-300"
                                >
                                  prathamyatharoop@gmail.com
                                </a>
                              </span>
                            ) : (
                              errorMessage
                            )}
                          </div>
                        )}

                        <form onSubmit={handleSubmit} noValidate className="space-y-5">
                          {/* Honeypot field (hidden) */}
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

                          {/* Name & Email (Side by Side on Desktop) */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Name Field */}
                            <div>
                              <label className="text-[14px] text-[#8a8a8a] font-medium mb-2 block select-none">
                                Name <span className="text-white/60">*</span>
                              </label>
                              <input
                                ref={nameInputRef}
                                type="text"
                                value={name}
                                onChange={(e) => {
                                  setName(e.target.value);
                                  if (touched.name) {
                                    setErrors((prev) => ({
                                      ...prev,
                                      name: validateField('name', e.target.value),
                                    }));
                                  }
                                }}
                                onBlur={() => handleBlur('name')}
                                placeholder="Your name"
                                className={`bg-[#0b0b0b] border ${
                                  errors.name && touched.name ? 'border-red-500/60' : 'border-white/12'
                                } rounded-[16px] px-[18px] py-[16px] text-[16px] text-white placeholder:text-[#555] w-full focus:outline-none focus:border-white/50 focus:ring-4 focus:ring-white/[0.08] transition-all duration-250`}
                              />
                              {errors.name && touched.name && (
                                <span className="text-[14px] text-[#ff7a7a] mt-1.5 font-normal block">
                                  {errors.name}
                                </span>
                              )}
                            </div>

                            {/* Email Field */}
                            <div>
                              <label className="text-[14px] text-[#8a8a8a] font-medium mb-2 block select-none">
                                Email <span className="text-white/60">*</span>
                              </label>
                              <input
                                ref={emailInputRef}
                                type="email"
                                value={email}
                                onChange={(e) => {
                                  setEmail(e.target.value);
                                  if (touched.email) {
                                    setErrors((prev) => ({
                                      ...prev,
                                      email: validateField('email', e.target.value),
                                    }));
                                  }
                                }}
                                onBlur={() => handleBlur('email')}
                                placeholder="you@example.com"
                                className={`bg-[#0b0b0b] border ${
                                  errors.email && touched.email ? 'border-red-500/60' : 'border-white/12'
                                } rounded-[16px] px-[18px] py-[16px] text-[16px] text-white placeholder:text-[#555] w-full focus:outline-none focus:border-white/50 focus:ring-4 focus:ring-white/[0.08] transition-all duration-250`}
                              />
                              {errors.email && touched.email && (
                                <span className="text-[14px] text-[#ff7a7a] mt-1.5 font-normal block">
                                  {errors.email}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Phone / WhatsApp Field */}
                          <div>
                            <label className="text-[14px] text-[#8a8a8a] font-medium mb-2 block select-none">
                              Phone or WhatsApp <span className="text-[#555] font-normal">(optional)</span>
                            </label>
                            <input
                              type="tel"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="+1 (555) 000-0000"
                              className="bg-[#0b0b0b] border border-white/12 rounded-[16px] px-[18px] py-[16px] text-[16px] text-white placeholder:text-[#555] w-full focus:outline-none focus:border-white/50 focus:ring-4 focus:ring-white/[0.08] transition-all duration-250"
                            />
                          </div>

                          {/* Project Type Chips */}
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
                                        ? 'bg-white text-black border-white shadow-sm scale-[1.02]'
                                        : 'bg-[#0b0b0b] text-[#a8a8a8] border-white/12 hover:border-white/30 hover:text-white'
                                    }`}
                                  >
                                    {type}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Message Textarea */}
                          <div>
                            <label className="text-[14px] text-[#8a8a8a] font-medium mb-2 block select-none">
                              Message <span className="text-white/60">*</span>
                            </label>
                            <textarea
                              ref={messageInputRef}
                              rows={5}
                              value={message}
                              onChange={(e) => {
                                setMessage(e.target.value);
                                if (touched.message) {
                                  setErrors((prev) => ({
                                    ...prev,
                                    message: validateField('message', e.target.value),
                                  }));
                                }
                              }}
                              onBlur={() => handleBlur('message')}
                              placeholder="Briefly describe your project, timeline, and goals..."
                              className={`bg-[#0b0b0b] border ${
                                errors.message && touched.message ? 'border-red-500/60' : 'border-white/12'
                              } rounded-[16px] px-[18px] py-[16px] text-[16px] text-white placeholder:text-[#555] w-full focus:outline-none focus:border-white/50 focus:ring-4 focus:ring-white/[0.08] transition-all duration-250 resize-none`}
                            />
                            {errors.message && touched.message && (
                              <span className="text-[14px] text-[#ff7a7a] mt-1.5 font-normal block">
                                {errors.message}
                              </span>
                            )}
                          </div>

                          {/* Submit Button */}
                          <div className="pt-2">
                            <button
                              type="submit"
                              disabled={isSubmitting}
                              className="w-full rounded-full bg-white text-black text-[18px] font-medium py-[18px] transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-neutral-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none relative overflow-hidden group flex items-center justify-center gap-3"
                            >
                              {isSubmitting ? (
                                <span className="flex items-center gap-2">
                                  <svg
                                    className="animate-spin h-5 w-5 text-black"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                  >
                                    <circle
                                      className="opacity-25"
                                      cx="12"
                                      cy="12"
                                      r="10"
                                      stroke="currentColor"
                                      strokeWidth="4"
                                    />
                                    <path
                                      className="opacity-75"
                                      fill="currentColor"
                                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                    />
                                  </svg>
                                  <span>Sending...</span>
                                </span>
                              ) : (
                                <span>Send message</span>
                              )}
                            </button>
                          </div>
                        </form>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </ContactModalContext.Provider>
  );
};
