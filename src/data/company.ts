import type { CompanyInfo } from '../types/index.js';

export const companyData: CompanyInfo = {
  name: 'Hatun Obra',
  legalName: 'Hatun Obra S.A.C.',
  tagline: 'Construcción, Arquitectura e Ingeniería Civil',
  description: 'Empresa especializada en edificación residencial, obras civiles, formulación de proyectos arquitectónicos y desarrollo inmobiliario en Nuevo Chimbote y la región Áncash.',
  location: 'Nuevo Chimbote, Áncash, Perú',
  fullAddress: 'Av. Las Flores 567, Nuevo Chimbote',
  phone: '921 222 888',
  email: 'hatun@gmail.com',
  businessHours: 'Lunes a Sábado de 9:00 AM - 6:00 PM',
  ruc: '20601470614',
  channels: [
    {
      label: 'Teléfono Directo',
      value: '921222888',
      href: 'tel:921222888',
      icon: 'phone',
      isPlaceholder: true,
    },
    {
      label: 'Correo de Consultas',
      value: 'hatun@gmail.com',
      href: 'mailto:hatun@gmail.com',
      icon: 'mail',
      isPlaceholder: true,
    },
    {
      label: 'Oficina Técnica',
      value: 'Av. Las Flores 567, Nuevo Chimbote',
      href: '#ubicacion',
      icon: 'map-pin',
      isPlaceholder: true,
    },
    {
      label: 'Horario de Atención',
      value: 'Lunes a Sábado de 9:00 AM - 6:00 PM',
      href: '#contacto',
      icon: 'clock',
      isPlaceholder: true,
    },
  ],
};
