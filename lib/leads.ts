export const CONTACT_PHONE_DISPLAY = '+91 99878 78093';
export const CONTACT_PHONE_E164 = '+919987878093';
export const CONTACT_WHATSAPP_NUMBER = '919987878093';
export const CONTACT_WHATSAPP_URL = `https://wa.me/${CONTACT_WHATSAPP_NUMBER}`;
export const CONTACT_EMAIL = 'hydroconceptindia@gmail.com';

export interface BookingLeadPayload {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export function buildWhatsAppLeadUrl(lead: BookingLeadPayload): string {
  const lines = [
    'Hello HYDRO CONCEPT, I would like to book a consultation.',
    '',
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    `Email: ${lead.email}`,
    `Service: ${lead.service}`,
  ];
  if (lead.message.trim()) {
    lines.push(`Details: ${lead.message.trim()}`);
  }
  return `${CONTACT_WHATSAPP_URL}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export interface LeadSubmitResult {
  emailSent: boolean;
  emailConfigured: boolean;
  whatsappUrl: string;
  error?: string;
}

/**
 * Sends the booking lead to email via Web3Forms (free tier, 250 submissions/month)
 * and always returns a pre-filled WhatsApp URL so the lead can also be sent on WhatsApp.
 */
export async function submitBookingLead(
  lead: BookingLeadPayload,
  source: string
): Promise<LeadSubmitResult> {
  const whatsappUrl = buildWhatsAppLeadUrl(lead);
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim();

  if (!accessKey) {
    return {
      emailSent: false,
      emailConfigured: false,
      whatsappUrl,
    };
  }

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `New Studio Booking: ${lead.service} — ${lead.name}`,
        from_name: 'HYDRO CONCEPT Website',
        replyto: lead.email,
        name: lead.name,
        phone: lead.phone,
        email: lead.email,
        service: lead.service,
        message: lead.message || '(No additional details provided)',
        source,
      }),
    });

    const data = await res.json().catch(() => null);
    if (res.ok && data?.success) {
      return { emailSent: true, emailConfigured: true, whatsappUrl };
    }

    return {
      emailSent: false,
      emailConfigured: true,
      whatsappUrl,
      error: data?.message || 'Could not send email right now.',
    };
  } catch {
    return {
      emailSent: false,
      emailConfigured: true,
      whatsappUrl,
      error: 'Network error while sending email.',
    };
  }
}
