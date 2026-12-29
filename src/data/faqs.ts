import type { FaqItem } from '../types/catalog';
export const DEFAULT_FAQS: FaqItem[] = [
  {
    question: '¿Cómo marco mi prenda si elijo Envío Directo?',
    answer:
      'Es muy sencillo. Te pones la prenda en casa, mides el largo deseado frente a un espejo y fijas el doblez con un alfiler de gancho o de cabeza. Nosotros tomaremos exactamente esa medida en el taller.',
    isOpen: false
  },
  {
    question: '¿Qué pasa si no sé qué servicio técnico necesito?',
    answer:
      '¡No te preocupes! Haz clic en el botón redondo verde de WhatsApp abajo a la derecha. Un especialista te atenderá de inmediato, podrás enviarle fotos de tu prenda y te guiará con el presupuesto.',
    isOpen: false
  },
  {
    question: '¿Cómo funciona el retiro y la entrega a domicilio?',
    answer:
      'Una vez coordinado el pedido por WhatsApp, agendamos el retiro y despacho entre 16:00 y 22:00 hrs. El servicio a domicilio tiene un recargo fijo de $2.500 CLP. Retiramos tus prendas en la puerta de tu hogar o conserjería, van al taller de costura y te las devolvemos listas en la misma dirección.',
    isOpen: false
  },
  {
    question: '¿Mis prendas están seguras en el proceso?',
    answer:
      'Absolutamente. Tratamos cada prenda con el máximo cuidado, registrando su ingreso. Además, nuestro compromiso de calce perfecto garantiza un trabajo con estándares de alta costura.',
    isOpen: false
  }
];