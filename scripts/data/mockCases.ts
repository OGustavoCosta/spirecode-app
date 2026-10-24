/* ======================================================================== */
/* IMPORTAÇÃO DE TIPAGEM */
import type { Case } from "@/payload-types"

/* Mesmo formato que o card vai receber do Payload, mas com a capa já como
   URL. Quando integrar, basta trocar o array pelo payload.find e resolver
   cover.desktop / cover.mobile como na home. */
export type MockCase = Pick<Case, 'id' | 'title' | 'slug' | 'websiteUrl' | 'excerpt' | 'services' | 'segments'> & {
  cover: { desktop: string, mobile: string }
  year: number
}

function cover(seed: string){
  return {
    desktop: `https://picsum.photos/seed/spire-case-${seed}/1600/1000`,
    mobile: `https://picsum.photos/seed/spire-case-${seed}/800/1100`,
  }
}

/* TODO: dados fictícios só para validar o layout com vários cases */
export const mockCases: MockCase[] = [
  {
    id: 1,
    title: 'Canto da Serra',
    slug: 'canto-da-serra',
    websiteUrl: 'https://example.com',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas posuere pretium nisl, vitae dictum lorem.',
    services: ['Site', 'Identidade visual'],
    segments: 'Hotelaria',
    cover: cover('1'),
    year: 2026,
  },
  {
    id: 2,
    title: 'Atlas Engenharia',
    slug: 'atlas-engenharia',
    websiteUrl: 'https://example.com',
    excerpt: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
    services: ['Sistema sob medida', 'ERP'],
    segments: 'Construção civil',
    cover: cover('2'),
    year: 2026,
  },
  {
    id: 3,
    title: 'Verde Vivo',
    slug: 'verde-vivo',
    websiteUrl: null,
    excerpt: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur.',
    services: ['E-commerce'],
    segments: 'Varejo',
    cover: cover('3'),
    year: 2025,
  },
  {
    id: 4,
    title: 'Nórdica',
    slug: 'nordica',
    websiteUrl: 'https://example.com',
    excerpt: 'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.',
    services: ['Landing page'],
    segments: 'Educação',
    cover: cover('4'),
    year: 2025,
  },
  {
    id: 5,
    title: 'Porto Seguro Log',
    slug: 'porto-seguro-log',
    websiteUrl: null,
    excerpt: 'Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae.',
    services: ['Time alocado', 'Sistema sob medida'],
    segments: 'Logística',
    cover: cover('5'),
    year: 2025,
  },
  {
    id: 6,
    title: 'Clínica Aurora',
    slug: 'clinica-aurora',
    websiteUrl: 'https://example.com',
    excerpt: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum.',
    services: ['Site', 'Landing page'],
    segments: 'Saúde',
    cover: cover('6'),
    year: 2025,
  },
  {
    id: 7,
    title: 'Grão Torrefação',
    slug: 'grao-torrefacao',
    websiteUrl: 'https://example.com',
    excerpt: 'Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet.',
    services: ['E-commerce', 'Identidade visual'],
    segments: 'Alimentos e bebidas',
    cover: cover('7'),
    year: 2024,
  },
  {
    id: 8,
    title: 'Fintrack',
    slug: 'fintrack',
    websiteUrl: null,
    excerpt: 'Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus.',
    services: ['Time alocado'],
    segments: 'Finanças',
    cover: cover('8'),
    year: 2024,
  },
  {
    id: 9,
    title: 'Mar Aberto',
    slug: 'mar-aberto',
    websiteUrl: 'https://example.com',
    excerpt: 'Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores.',
    services: ['Site'],
    segments: 'Turismo',
    cover: cover('9'),
    year: 2024,
  },
  {
    id: 10,
    title: 'Ferro & Forma',
    slug: 'ferro-e-forma',
    websiteUrl: null,
    excerpt: 'Similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga.',
    services: ['ERP'],
    segments: 'Indústria',
    cover: cover('10'),
    year: 2024,
  },
]
