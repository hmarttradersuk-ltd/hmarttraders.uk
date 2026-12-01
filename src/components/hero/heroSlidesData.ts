export type ArchitectureLayerId = 'edge' | 'core' | 'api' | 'commerce' | 'automation';

export interface HeroServiceItem {
  id: string;
  index: string;
  name: string;
  layer: ArchitectureLayerId;
}

/**
 * 10 sequential Hero capabilities (Names Only, strictly ordered 01 -> 10).
 */
export const HERO_SERVICES: HeroServiceItem[] = [
  {
    id: 'software-engineering',
    index: '01',
    name: 'Software Engineering',
    layer: 'core',
  },
  {
    id: 'web-development',
    index: '02',
    name: 'Web Development',
    layer: 'edge',
  },
  {
    id: 'mobile-applications',
    index: '03',
    name: 'Mobile Applications',
    layer: 'edge',
  },
  {
    id: 'ai-development',
    index: '04',
    name: 'AI Development',
    layer: 'core',
  },
  {
    id: 'saas-platforms',
    index: '05',
    name: 'SaaS Platforms',
    layer: 'commerce',
  },
  {
    id: 'api-development',
    index: '06',
    name: 'API Development',
    layer: 'api',
  },
  {
    id: 'cloud-solutions',
    index: '07',
    name: 'Cloud Solutions',
    layer: 'automation',
  },
  {
    id: 'automation-systems',
    index: '08',
    name: 'Automation Systems',
    layer: 'automation',
  },
  {
    id: 'plugin-development',
    index: '09',
    name: 'Plugin Development',
    layer: 'api',
  },
  {
    id: 'ecommerce-solutions',
    index: '10',
    name: 'E-commerce Solutions',
    layer: 'commerce',
  },
];
