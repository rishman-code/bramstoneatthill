// Stock photography used across the site.
//
// Every photo is from Unsplash and used under the Unsplash License
// (https://unsplash.com/license): free for commercial use, no permission
// needed, attribution appreciated but not required. Credits are listed on
// /photo-credits. They show London streets and buildings in general, not
// properties we let, and the people are models, not our clients.
//
// The images are downloaded once at build time, resized and served from
// this site as WebP (see astro.config.mjs `image.domains`). To swap a photo,
// change the Unsplash id and file id below.

export interface Photo {
  /** Unsplash CDN file id, the part after "photo-" */
  file: string;
  /** Unsplash photo page id */
  page: string;
  alt: string;
  credit: string;
  subject: string;
}

const photo = (file: string, page: string, alt: string, credit: string, subject: string): Photo => ({ file, page, alt, credit, subject });

export const photos = {
  stuccoTerrace: photo('1587397071165-c1de775ca223', 'SmetS7ownSg', 'A row of white stucco London townhouses behind bare plane trees', 'Luke Tanis', 'Stucco terrace'),
  tenantsSofa: photo('1739302750675-042ed497a429', 'rjnIYeC6rmA', 'Two friends laughing together on a sofa at home', 'Ninthgrid', 'Friends at home'),
  engineer: photo('1787672357491-d43acdf974cb', 'F4ox6XvbDps', 'A smiling maintenance engineer in a blue work uniform and cap', 'Divaris Shirichena', 'Maintenance engineer'),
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

/** Source URL on the Unsplash CDN, capped at 2000px wide so builds stay quick. */
// PHOTO_BASE lets an offline build point at a local stand-in server.
const base = process.env.PHOTO_BASE || 'https://images.unsplash.com';
export const photoSrc = (p: Photo) => `${base}/photo-${p.file}?w=2000&q=85&fm=jpg&fit=max`;
export const photoPage = (p: Photo) => `https://unsplash.com/photos/${p.page}`;
