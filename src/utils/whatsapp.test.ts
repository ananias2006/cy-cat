import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  validateReservationForm,
} from './whatsapp';

test('validateReservationForm requires tutorName and catName', () => {
  const emptyErrors = validateReservationForm('   ', '');
  assert.equal(emptyErrors.tutorName, 'Informe o seu nome para continuarmos.');
  assert.equal(emptyErrors.catName, 'Informe o nome do seu gatinho.');

  const partialErrors = validateReservationForm('Juliana', ' ');
  assert.equal(partialErrors.tutorName, undefined);
  assert.equal(partialErrors.catName, 'Informe o nome do seu gatinho.');

  const valid = validateReservationForm('Juliana', 'Luna');
  assert.deepEqual(valid, {});
});

test('buildWhatsAppMessage formats standard reservation without observations or medication line', () => {
  const msg = buildWhatsAppMessage({
    tutorName: ' Juliana Martins ',
    catName: ' Luna ',
    profile: '1 gatinho',
    service: 'Hospedagem para Gatos',
    neutered: 'Sim, castrado(a)',
    vaccines: 'Sim, vacinas em dia',
    observations: '  ',
  });

  assert.match(msg, /\*Tutor\(a\):\* Juliana Martins/);
  assert.match(msg, /\*Nome do\(s\) gatinho\(s\):\* Luna/);
  assert.match(msg, /\*Vacinas:\* Sim, vacinas em dia/);
  assert.equal(msg.includes('*Medicação:*'), false);
  assert.equal(msg.includes('*Observações:*'), false);
});

test('buildWhatsAppMessage includes observations when provided', () => {
  const msg = buildWhatsAppMessage({
    tutorName: 'Carlos',
    catName: 'Mingau',
    profile: 'Gato idoso / Cuidados especiais',
    service: 'Cuidados Especiais & Acompanhamento',
    neutered: 'Sim, castrado(a)',
    vaccines: 'Em atualização / Dúvida',
    observations: 'Prefere sachê de salmão',
  });

  assert.match(msg, /\*Observações:\* Prefere sachê de salmão/);
});

test('buildWhatsAppUrl generates encoded wa.me URL for Cy Cat Hotel number', () => {
  const url = buildWhatsAppUrl({
    tutorName: 'Ana',
    catName: 'Mel',
    profile: '1 gatinho',
    service: 'Hospedagem para Gatos',
    neutered: 'Sim, castrado(a)',
    vaccines: 'Sim, vacinas em dia',
    observations: '',
  });

  assert.ok(url.startsWith('https://wa.me/5511980146039?text='));
  assert.ok(decodeURIComponent(url).includes('*Tutor(a):* Ana'));
});
