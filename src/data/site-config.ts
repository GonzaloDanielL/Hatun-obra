import { companyData } from './company.js';
import { navigationItems } from './navigation.js';

export const siteMetadata = {
  name: companyData.name,
  legalName: companyData.legalName,
  tagline: companyData.tagline,
  description: companyData.description,
  location: companyData.location,
  url: 'https://hatunobra.pe',
};

export { companyData, navigationItems };
