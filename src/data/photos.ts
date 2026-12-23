// Stock photography used across the site.
//
// Photos are from Unsplash (https://unsplash.com/license) or, where marked
// with `pexels(...)`, from Pexels (https://www.pexels.com/license/). Both are
// free for commercial use, no permission needed, attribution appreciated but
// not required. Credits are listed on
// /photo-credits. They show London streets and buildings in general, not
// properties we let, and the people are models, not our clients.
//
// The images are downloaded once at build time, resized and served from
// this site as WebP (see astro.config.mjs `image.domains`). To swap a photo,
// change its ids below.

export interface Photo {
  source: 'Unsplash' | 'Pexels';
  /** Unsplash CDN file id, the part after "photo-", or the Pexels photo number */
  file: string;
  /** Unsplash photo page id, or the Pexels photo page slug */
  page: string;
  alt: string;
  credit: string;
  subject: string;
  /** Unsplash only: size and crop parameters, to zoom in on part of the photo */
  crop?: string;
}

const photo = (file: string, page: string, alt: string, credit: string, subject: string): Photo => ({ source: 'Unsplash', file, page, alt, credit, subject });
const pexels = (file: string, page: string, alt: string, credit: string, subject: string): Photo => ({ source: 'Pexels', file, page, alt, credit, subject });

export const photos = {
  stuccoTerrace: photo('1587397071165-c1de775ca223', 'SmetS7ownSg', 'A row of white stucco London townhouses behind bare plane trees', 'Luke Tanis', 'Stucco terrace'),
  tenantsSofa: pexels('8145352', 'women-sitting-on-a-sofa-while-talking-business-8145352', 'Three young professional women talking on a sofa', 'Olia Danilevich', 'Young professionals talking'),
  plumber: { ...photo('1749532125405-70950966b0e5', 'jaP5ClBdIyU', 'A plumber in overalls repairing pipework in a bathroom, with a toolbox beside him', 'bhagya laxmi', 'Plumber at work'), crop: 'w=2000&h=1333&fit=crop&crop=focalpoint&fp-x=0.57&fp-y=0.5&fp-z=1.45' },
  georgianDoors: photo('1651964723487-722c8acc07d6', 'MTLo8L8L5i4', 'A Georgian brick terrace in London with brightly painted front doors', 'Daniil Korbut', 'Georgian terrace'),
  keys: photo('1741156386380-0236c72eb6f9', 'bqUZEAeWuok', 'A hand holding a set of house keys inside a front door', 'Jakub Żerdzicki', 'House keys'),
  drilling: photo('1646640381839-02748ae8ddf0', 'UovTD1dG-lA', 'A tradesman using a drill to repair a window frame', 'Jimmy Nilsson Masth', 'Repair in progress'),
  mansionBlocks: photo('1694501522559-980c07631b21', 'YjmnoFxpgIU', 'A London street lined with red-brick mansion blocks', 'Loris Boulinguez', 'Mansion blocks'),
  sharers: photo('1688548566509-44023d14c4cf', 'Ee0r4PFMiUo', 'Two housemates chatting on a sofa in a bright living room', 'Marea Wellness', 'Housemates'),
  guestRelaxing: photo('1640087975859-f2e7a8d09634', 'r_K7rCRTeUI', 'A guest relaxing with a drink on a sofa beside a sunny window', 'Julian Bock', 'Relaxing at home'),
  georgianSquare: photo('1713101418878-2bcc194548ef', '4eoMeTh6_WA', 'Georgian brick townhouses facing a tree-lined London square', 'Samuel Regan-Asante', 'Georgian square'),
  mews: photo('1510265119258-db115b0e8172', 'DrhYt-kAe9s', 'A cobbled London mews lined with painted houses and climbing plants', 'Bruno Martins', 'London mews'),
  northLondonView: photo('1697747218239-ecbdf5fdf300', 'LSThQmblLgg', 'An autumn view across North London parkland towards the City skyline', 'Peter Sil', 'North London view'),
  victorianRedBrick: photo('1566515610329-94f02c3707d6', 'NP9VBSCzEuU', 'A row of red-brick Victorian houses with bay windows', 'Martin Sepion', 'Victorian houses'),
  pastelStucco: photo('1694501522675-ceb1ab66b105', 'KfOZ_Fd1k1k', 'A street of white and pastel stucco houses in West London', 'Loris Boulinguez', 'Stucco street'),
  stuccoPorch: photo('1698046474145-69e8e0ba82fb', 'xBHFczqUxu4', 'A white stucco porch with a black front door and potted plants', 'Lawrence Chismorie', 'Stucco porch'),
  paintedDoors: photo('1729897671630-b335eca8045f', '88VTBR4PwCk', 'A London street of terraced houses with painted front doors', 'Joylynn Goh', 'Terraced street'),
  reading: photo('1758523668661-3ed85a005b0d', 'AGRzMkGSpfc', 'A man reading with a coffee by a window at home', 'Vitaly Gariev', 'Reading at home'),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/** Source URL on the photo library's CDN, capped at 2000px wide so builds stay quick. */
// PHOTO_BASE lets an offline build point at a local stand-in server.
const local = process.env.PHOTO_BASE;
export const photoSrc = (p: Photo) =>
  p.source === 'Pexels' && !local
    ? `https://images.pexels.com/photos/${p.file}/pexels-photo-${p.file}.jpeg?auto=compress&cs=tinysrgb&w=2000`
    : `${local || 'https://images.unsplash.com'}/photo-${p.file}?${p.crop ?? 'w=2000&fit=max'}&q=85&fm=jpg`;
export const photoPage = (p: Photo) =>
  p.source === 'Pexels' ? `https://www.pexels.com/photo/${p.page}/` : `https://unsplash.com/photos/${p.page}`;
