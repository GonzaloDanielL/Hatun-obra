import type { ServiceItem, ProjectCatalogItem } from '../types/index.js';

export const servicesData: ServiceItem[] = [
  {
    id: 'edificaciones',
    title: 'Edificación Residencial y Multifamiliar',
    shortDesc: 'Construcción integral de viviendas unifamiliares, condominios y edificios con estrictos estándares de sismorresistencia.',
    fullDesc: 'Desarrollamos proyectos residenciales de alta exigencia estructural y estética en Nuevo Chimbote y la costa de Áncash. Implementamos sistemas constructivos normados bajo el Reglamento Nacional de Edificaciones (RNE), garantizando durabilidad y optimización de presupuesto en cada fase de obra.',
    imageKey: 'service-edificaciones',
    features: ['Estructuras y cimentaciones sismorresistentes', 'Control riguroso de mezclas y aceros', 'Acabados arquitectónicos de alta durabilidad'],
  },
  {
    id: 'arquitectura',
    title: 'Diseño Arquitectónico y Planimetría',
    shortDesc: 'Elaboración de planos ejecutivos, modelado espacial y formulación de expedientes técnicos para licencias.',
    fullDesc: 'Concebimos proyectos que integran funcionalidad bioclimática, eficiencia espacial y armonía con el entorno urbano. Producimos expedientes técnicos integrales (arquitectura, estructuras, instalaciones) que aceleran aprobaciones municipales y previenen sobrecostos.',
    imageKey: 'service-arquitectura',
    features: ['Expedientes técnicos de licencia de obra', 'Modelado 3D y compatibilización técnica', 'Diseño estructural y sanitario certificado'],
  },
  {
    id: 'inmobiliaria',
    title: 'Gestión y Desarrollo Inmobiliario',
    shortDesc: 'Asesoría técnica en habilitaciones urbanas, subdivisión de predios y estructuración de proyectos de inversión.',
    fullDesc: 'Acompañamos a propietarios e inversionistas en la viabilidad técnica, legal y económica de sus predios en Áncash. Evaluamos el potencial edificatorio y transformamos terrenos en oportunidades inmobiliarias sostenibles y de alta plusvalía.',
    imageKey: 'service-inmobiliaria',
    features: ['Estudios de cabida y zonificación municipal', 'Saneamiento físico-legal de predios', 'Estructuración de proyectos inmobiliarios'],
  },
  {
    id: 'remodelacion',
    title: 'Supervisión y Remodelaciones',
    shortDesc: 'Ampliación, reforzamiento estructural y modernización de espacios comerciales y residenciales.',
    fullDesc: 'Intervenimos edificaciones existentes con diagnósticos de integridad estructural, redistribución de ambientes y ejecución de obra limpia. Maximizamos el valor comercial de inmuebles garantizando seguridad y cumplimiento de cronogramas.',
    imageKey: 'service-remodelacion',
    features: ['Reforzamiento y adecuación estructural', 'Remodelación de locales comerciales', 'Supervisión y control técnico de obra'],
  },
];

export const catalogProjects: ProjectCatalogItem[] = [
  {
    id: 'proj-1',
    title: 'Residencia Las Praderas',
    category: 'Edificación Residencial',
    imageKey: 'project-residencial',
    location: 'Nuevo Chimbote',
  },
  {
    id: 'proj-2',
    title: 'Centro Corporativo Pacífico',
    category: 'Edificación Comercial',
    imageKey: 'project-comercial',
    location: 'Chimbote',
  },
  {
    id: 'proj-3',
    title: 'Complejo Logístico Industrial',
    category: 'Infraestructura Civil',
    imageKey: 'project-industrial',
    location: 'Región Áncash',
  },
];

export const catalogSynthesis = {
  title: 'Compromiso Constructivo',
  description: 'Cada metro cuadrado edificado por Hatun Obra refleja precisión de ingeniería, honestidad en los materiales y cumplimiento incondicional de los plazos acordados.',
};
