export interface DifferentiatorItem {
  id: string;
  title: string;
  description: string;
  badge?: string;
}

export interface AboutSectionData {
  title: string;
  editorialText: string;
  secondaryText: string;
  differentiators: DifferentiatorItem[];
}
