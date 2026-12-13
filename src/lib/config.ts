export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
}

export interface FeaturedDownload {
  os: string;
  available: boolean;
  url: string;
}

export const SITE_CONFIG = {
  siteUrl: 'https://imnahn.is-a.dev',
  mainSiteUrl: 'https://imnahn.io.vn',
  brand: 'Nhân.',
  subsiteLabel: 'Portfolio',
  fullName: 'Chu Thành Nhân',
  asciiName: 'Chu Thanh Nhan',
  handle: 'imnahn',
  role: 'Game Developer · Software Engineer · UI/UX Designer',
  email: 'thanhnhan.contact.work@gmail.com',
  phones: [
    { display: '0708 693 366', raw: '0708693366', tel: '+84708693366' },
    { display: '0946 002 864', raw: '0946002864', tel: '+84946002864' },
  ],
  location: {
    en: 'Tran Bien, Dong Nai, Vietnam',
    vi: 'Trấn Biên, Đồng Nai, Việt Nam',
  },
  cvUrl: '/CV.pdf',
  portrait: {
    src: '/img/IMG_8556.jpg',
    width: 960,
    height: 904,
    alt: 'Chu Thành Nhân portrait with camera',
  },
  socials: [
    { id: 'github', label: 'GitHub', handle: '@imnotnahn', url: 'https://github.com/imnotnahn' },
    { id: 'linkedin', label: 'LinkedIn', handle: 'in/imnotnhan', url: 'https://www.linkedin.com/in/imnotnhan/' },
    { id: 'instagram', label: 'Instagram', handle: '@nowim.nhan', url: 'https://www.instagram.com/nowim.nhan/' },
    { id: 'facebook', label: 'Facebook', handle: 'Thanh.Nhan.428204', url: 'https://www.facebook.com/Thanh.Nhan.428204' },
    { id: 'discord', label: 'Discord', handle: 'Discord Profile', url: 'https://discordapp.com/users/917357763292700732' },
  ] as SocialLink[],
  downloads: [
    {
      os: 'Linux',
      available: true,
      url: 'https://github.com/imnotnahn/remakeGitFourchette/releases/tag/application',
    },
    { os: 'Windows', available: false, url: '' },
    { os: 'macOS', available: false, url: '' },
  ] as FeaturedDownload[],
} as const;
