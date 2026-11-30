export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  imageKey: string;
  features: string[];
}

export interface ProjectCatalogItem {
  id: string;
  title: string;
  category: string;
  imageKey: string;
  location: string;
}
