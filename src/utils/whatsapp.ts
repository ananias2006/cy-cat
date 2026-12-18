import { WHATSAPP_NUMBER } from '../data/hotelData';

export interface ReservationFormInput {
  tutorName: string;
  catName: string;
  profile: string;
  service: string;
  neutered: string;
  vaccines: string;
  observations: string;
}

export interface ReservationValidationErrors {
  tutorName?: string;
  catName?: string;
}

export function validateReservationForm(
  tutorName: string,
  catName: string,
): ReservationValidationErrors {
  const errors: ReservationValidationErrors = {};
  if (!tutorName.trim()) {
    errors.tutorName = 'Informe o seu nome para continuarmos.';
  }
  if (!catName.trim()) {
    errors.catName = 'Informe o nome do seu gatinho.';
  }
  return errors;
}

export function buildWhatsAppMessage(input: ReservationFormInput): string {
  const lines = [
    'Olá! Gostaria de falar com o *Cy Cat Hotel*.',
    '',
    `*Tutor(a):* ${input.tutorName.trim()}`,
    `*Nome do(s) gatinho(s):* ${input.catName.trim()}`,
    `*Perfil:* ${input.profile}`,
    `*Interesse:* ${input.service}`,
    `*Castração:* ${input.neutered}`,
    `*Vacinas:* ${input.vaccines}`,
  ];

  if (input.observations.trim()) {
    lines.push(`*Observações:* ${input.observations.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(input: ReservationFormInput): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    buildWhatsAppMessage(input),
  )}`;
}
