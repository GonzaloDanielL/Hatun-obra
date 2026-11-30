// Contratos para información corporativa de Hatun Obra
export interface ContactChannel {
  label: string;
  value: string;
  href: string;
  icon?: string;
  isPlaceholder?: boolean;
}

export interface CompanyInfo {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  location: string;
  fullAddress: string;
  phone: string;
  email: string;
  businessHours: string;
  ruc: string;
  channels: ContactChannel[];
}
