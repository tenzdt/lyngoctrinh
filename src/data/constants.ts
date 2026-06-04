export const NAV_LINKS = [
  { href: '#', label: 'Trang chủ' },
  { href: '#about', label: 'Về tôi' },
  { href: '#experience', label: 'Kinh nghiệm' },
  { href: '#skills', label: 'Kỹ năng' },
  { href: '#contact', label: 'Liên hệ' },
] as const;

export const SKILLS = [
  'Content Marketing cơ bản',
  'Thiết kế hình ảnh (Canva)',
  'Kỹ năng giao tiếp',
  'Làm việc nhóm',
  'Quản trị Fanpage',
  'Nghiên cứu Insight',
] as const;

export const CONTACT_INFO = {
  email: 'Lyngoctrinh2509@gmail.com',
  phone: '0774082424',
  address: 'Topaz Elite, khu phố 39, phường Chánh Hưng, TP.HCM',
} as const;

export const CONTACT_FORM_SCRIPT_URL =
  import.meta.env.VITE_CONTACT_FORM_SCRIPT_URL;

export const FORM_RECIPIENT_EMAIL = CONTACT_INFO.email;

export const EDUCATION = {
  school: 'Đại học Công Nghệ TP.HCM (HUTECH)',
  major: 'Digital Marketing',
} as const;

export type ExperienceItem = {
  role: string;
  title: string;
  company: string;
  tasks: string[];
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Thực tập sinh',
    title: 'Content Marketing',
    company: 'PIDU Digital',
    tasks: [
      'Lên ý tưởng và viết kịch bản cho các video đăng trên nền tảng Tiktok.',
      'Phát triển nội dung fanpage, đảm bảo nội dung đăng tải đều đặn và đúng định hướng thương hiệu.',
      'Nghiên cứu insight khách hàng và cập nhật liên tục xu hướng (trends) ngành nail.',
    ],
  },
  {
    role: 'Thực tập sinh',
    title: 'Content Marketing & Social Media',
    company: 'Công ty TNHH TBVP Mực in Đức Quý',
    tasks: [
      'Xây dựng nội dung cho đa kênh: Facebook, TikTok và Shopee.',
      'Thiết kế hình ảnh sản phẩm và banner khuyến mãi bằng Canva. Edit video ngắn về cách sử dụng hộp mực.',
      'Quản lý tương tác, tư vấn và chăm sóc khách hàng trực tuyến (online). Hỗ trợ quảng bá phát triển kênh mạng xã hội.',
    ],
  },
];

export const PROFILE_IMAGE =
  'https://picsum.photos/seed/lyngoctrinh/800/1000';

/** Thay bằng URL file CV thật khi có */
export const CV_URL = '#contact';
