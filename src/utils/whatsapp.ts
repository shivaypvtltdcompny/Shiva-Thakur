import { BookingFormData } from '../types';

export const COMPANY_PHONE = '9286187959';
export const COMPANY_PHONE_INTERNATIONAL = '919286187959';
export const COMPANY_EMAIL = 'sshivay796@gmail.com';
export const COMPANY_INSTAGRAM = 'https://www.instagram.com/p/DcGkCROTwat/?igsi=YzJ4bmg5N2Ztd2cw';
export const COMPANY_ADDRESS = '25/56 Basai Khurd, Tajganj, Fatehabad Road, Agra, Uttar Pradesh - 282001';

export function createWhatsAppUrl(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${COMPANY_PHONE_INTERNATIONAL}?text=${encodedMessage}`;
}

export function getHeroBookingUrl(): string {
  return createWhatsAppUrl('Hello Shivay Private Limited, I want to discuss a project.');
}

export function getOfferClaimUrl(): string {
  return createWhatsAppUrl(
    'Hello Shivay Private Limited! I want to claim the FIRST PROJECT SPECIAL offer (FREE Logo + Video + Animation for first-time clients). Please guide me on getting started.'
  );
}

export function getServiceDiscussUrl(serviceTitle: string): string {
  return createWhatsAppUrl(
    `Hello Shivay Private Limited, I am interested in discussing your "${serviceTitle}" service for my business.`
  );
}

export function getPricingQuoteUrl(tier: string): string {
  return createWhatsAppUrl(
    `Hello Shivay Private Limited, I would like to get a Custom Quote for the "${tier}" plan tailored to my business requirements.`
  );
}

export function formatBookingMessage(data: BookingFormData): string {
  return `New Project Booking
Name: ${data.name || 'N/A'}
Business: ${data.businessName || 'N/A'}
Phone: ${data.whatsappNumber || 'N/A'}
Email: ${data.email || 'N/A'}
Service: ${data.service || 'N/A'}
Preferred Contact: ${data.preferredContact || 'WhatsApp'}
Project Details: ${data.projectDetails || 'N/A'}`;
}

export function getBookingFormWhatsAppUrl(data: BookingFormData): string {
  return createWhatsAppUrl(formatBookingMessage(data));
}
