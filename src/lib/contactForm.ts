import { siteConfig } from '../data/siteConfig';

export const PROJECT_TYPES = [
  'Website',
  'Web app',
  'E-commerce store',
  'Booking system',
  'Mobile app',
  'Something else',
] as const;

export type ContactField = 'name' | 'email' | 'phone' | 'message';

export function validateContactField(
  field: ContactField,
  value: string,
  callBack = false
): string | undefined {
  const trimmed = value.trim();
  if (field === 'name' && !trimmed) {
    return 'Please enter your name.';
  }
  if (field === 'email') {
    if (!trimmed) return 'Please enter your email address.';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) return 'Please enter a valid email address.';
  }
  if (field === 'phone' && callBack) {
    if (!trimmed) return 'Please enter your phone or WhatsApp number.';
    const digits = trimmed.replace(/[^\d]/g, '');
    if (digits.length < 7) return 'Please enter a valid phone number.';
  }
  if (field === 'message') {
    if (!trimmed) return 'Please enter a message.';
    if (trimmed.length < 10) return 'Please enter a message of at least 10 characters.';
  }
  return undefined;
}

export interface ContactEnquiryPayload {
  name: string;
  email: string;
  phone: string;
  callBack: boolean;
  projectType: string;
  message: string;
}

export async function submitContactEnquiry(
  payload: ContactEnquiryPayload
): Promise<{ ok: true } | { ok: false; error: string }> {
  const callBackText = `Call back requested: ${payload.callBack ? 'yes' : 'no'}`;
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;

  if (!accessKey || accessKey.trim() === '') {
    const mailtoSubject = encodeURIComponent(`New portfolio enquiry from ${payload.name.trim()}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${payload.name.trim()}\nEmail: ${payload.email.trim()}\nPhone: ${
        payload.callBack ? payload.phone.trim() : ''
      }\n${callBackText}\nProject Type: ${payload.projectType}\n\nMessage:\n${payload.message.trim()}`
    );
    window.open(`mailto:${siteConfig.email}?subject=${mailtoSubject}&body=${mailtoBody}`);
    return { ok: true };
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
        subject: `New portfolio enquiry from ${payload.name.trim()}`,
        from_name: 'Portfolio Contact Form',
        replyto: payload.email.trim(),
        name: payload.name.trim(),
        email: payload.email.trim(),
        phone: payload.callBack ? payload.phone.trim() : '',
        call_back_requested: payload.callBack ? 'yes' : 'no',
        project_type: payload.projectType || '',
        message: `${payload.message.trim()}\n\n${callBackText}`,
        botcheck: '',
      }),
    });

    const data = await response.json();
    if (response.ok && data.success === true) {
      try {
        sessionStorage.setItem('contact_last_sent', Date.now().toString());
      } catch {
        // Ignore
      }
      return { ok: true };
    }

    return {
      ok: false,
      error: `Something went wrong. Please try again, or email me directly at ${siteConfig.email}`,
    };
  } catch {
    return {
      ok: false,
      error: `Something went wrong. Please try again, or email me directly at ${siteConfig.email}`,
    };
  }
}
