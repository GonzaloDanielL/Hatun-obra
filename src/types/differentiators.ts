// Diferenciales técnicos y especificaciones de la constructora
export interface Differentiator {
  code: string;
  title: string;
  description: string;
  metricLabel?: string;
}

export interface AboutData {
  title: string;
  subtitle: string;
  editorialParagraphs: string[];
  differentiators: Differentiator[];
}
