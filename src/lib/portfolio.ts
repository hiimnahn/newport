export type Lang = 'en' | 'vi';

export interface BilingualText {
  en: string;
  vi: string;
}

export interface SkillItem {
  id: string;
  name: BilingualText;
  experience: BilingualText;
  projects: BilingualText;
  details: BilingualText;
}

export interface SkillCategory {
  categoryKey: 'dev' | 'tools' | 'pro';
  title: BilingualText;
  items: SkillItem[];
}

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  caption: BilingualText;
}

export interface ProjectLocaleContent {
  title: string;
  category: string;
  client: string;
  completionDate: string;
  summary: string;
  paragraphs: string[];
  highlights: string[];
}

export interface ProjectItem {
  id: number;
  slug: string;
  filterGroup: 'game' | 'linux' | 'app' | 'web';
  technologies: string[];
  thumbnail: {
    src: string;
    width: number;
    height: number;
  };
  images: ProjectImage[];
  link: string;
  videoEmbed?: string;
  en: ProjectLocaleContent;
  vi: ProjectLocaleContent;
}

export interface TimelineItem {
  id: string;
  type: 'education' | 'experience';
  date: BilingualText;
  title: BilingualText;
  organization: BilingualText;
  description: BilingualText;
}

export const SKILLS_DATA: SkillCategory[] = [
  {
    categoryKey: 'dev',
    title: { en: 'Development', vi: 'Lập trình' },
    items: [
      {
        id: 'html-css',
        name: { en: 'HTML5 / CSS3', vi: 'HTML5 / CSS3' },
        experience: { en: '2+ years', vi: '2+ năm' },
        projects: { en: 'Portfolio, Blog & Responsive Web Apps', vi: 'Portfolio, Blog & Web App đa thiết bị' },
        details: {
          en: 'Semantic HTML5, CSS Grid/Flexbox, custom design tokens, Tailwind CSS, and WCAG AA accessibility.',
          vi: 'HTML5 ngữ nghĩa, CSS Grid/Flexbox, hệ thống Design Tokens, Tailwind CSS và chuẩn trợ năng WCAG AA.',
        },
      },
      {
        id: 'javascript',
        name: { en: 'TypeScript / JavaScript', vi: 'TypeScript / JavaScript' },
        experience: { en: '2+ years', vi: '2+ năm' },
        projects: { en: 'Astro Sites, Interactive Web UIs & WebGL', vi: 'Astro Sites, Giao diện tương tác & WebGL' },
        details: {
          en: 'Strict TypeScript, modern ES6+, async workflows, Astro static architecture, and modular DOM scripting.',
          vi: 'TypeScript strict, ES6+ hiện đại, bất đồng bộ async/await, kiến trúc tĩnh Astro và tối ưu DOM.',
        },
      },
      {
        id: 'python',
        name: { en: 'Python', vi: 'Python' },
        experience: { en: '2+ years', vi: '2+ năm' },
        projects: {
          en: 'Terminal Note CLI, Git Fourchette, Discord Bot',
          vi: 'Terminal Note CLI, Git Fourchette, Discord Bot',
        },
        details: {
          en: 'PyQt6 desktop apps, PyPI CLI packages (Click/Rich), asyncio bots, and Gemini API integration.',
          vi: 'Ứng dụng Desktop PyQt6, thư viện CLI trên PyPI (Click/Rich), bot asyncio & tích hợp Gemini API.',
        },
      },
      {
        id: 'cpp',
        name: { en: 'C / C++', vi: 'C / C++' },
        experience: { en: '4+ years', vi: '4+ năm' },
        projects: { en: 'Computer Engineering & Embedded Systems', vi: 'Hệ thống nhúng & Kỹ thuật Máy tính' },
        details: {
          en: 'Systems programming, data structures & algorithms, memory management, and performance-critical code.',
          vi: 'Lập trình hệ thống, cấu trúc dữ liệu & giải thuật, quản lý bộ nhớ và tối ưu hiệu năng cấp thấp.',
        },
      },
      {
        id: 'csharp',
        name: { en: 'C#', vi: 'C#' },
        experience: { en: '2+ years', vi: '2+ năm' },
        projects: { en: 'UIT Car Racing & Unity Simulation Games', vi: 'UIT Car Racing & Các dự án mô phỏng Unity' },
        details: {
          en: 'Object-oriented game architecture, physics/UI scripting, event-driven Unity systems & profiling.',
          vi: 'Kiến trúc hướng đối tượng cho game, lập trình vật lý/UI, hệ thống sự kiện trong Unity và tối ưu frame rate.',
        },
      },
      {
        id: 'nodejs',
        name: { en: 'Node.js', vi: 'Node.js' },
        experience: { en: '2+ years', vi: '2+ năm' },
        projects: { en: 'REST APIs & Developer Tooling', vi: 'REST APIs & Công cụ tự động hóa' },
        details: {
          en: 'Express.js backend services, RESTful API integration, build scripts, and package workflows.',
          vi: 'Xây dựng dịch vụ backend với Express.js, tích hợp RESTful API và script tự động hóa.',
        },
      },
    ],
  },
  {
    categoryKey: 'tools',
    title: { en: 'Engines & Tools', vi: 'Engine & Công cụ' },
    items: [
      {
        id: 'unity',
        name: { en: 'Unity Engine', vi: 'Unity Engine' },
        experience: { en: '2+ years', vi: '2+ năm' },
        projects: { en: 'UIT Car Racing - Professional Board', vi: 'UIT Car Racing - Bảng Chuyên Nghiệp' },
        details: {
          en: '2D/3D simulation, vehicle physics, responsive game HUDs, and Unity Profiler optimization.',
          vi: 'Mô phỏng 2D/3D, vật lý xe tự hành, thiết kế HUD/UI trong game và tối ưu bằng Unity Profiler.',
        },
      },
      {
        id: 'blender',
        name: { en: 'Blender 3D', vi: 'Blender 3D' },
        experience: { en: '2+ years', vi: '2+ năm' },
        projects: { en: '3D Game Assets & Environment Props', vi: 'Mô hình 3D & Tài nguyên môi trường Game' },
        details: {
          en: 'Low/mid-poly 3D modeling, UV unwrapping, texturing, rigging basics, and Unity export pipelines.',
          vi: 'Dựng hình 3D low/mid-poly, trải UV, làm vật liệu và xuất tài nguyên chuẩn cho game engine.',
        },
      },
      {
        id: 'photoshop',
        name: { en: 'Photoshop', vi: 'Photoshop' },
        experience: { en: '3+ years', vi: '3+ năm' },
        projects: { en: 'Game UI Assets, Key Visuals & Photography', vi: 'Tài nguyên UI Game, Ấn phẩm & Nhiếp ảnh' },
        details: {
          en: 'UI mockups, texture composition, photo retouching, color grading, and visual asset refinement.',
          vi: 'Thiết kế mockup giao diện, xử lý texture, hậu kỳ nhiếp ảnh, chỉnh màu và tinh chỉnh tài nguyên.',
        },
      },
      {
        id: 'illustrator',
        name: { en: 'Illustrator', vi: 'Illustrator' },
        experience: { en: '2+ years', vi: '2+ năm' },
        projects: { en: 'Brand Logos, Vector Icons & HUD Elements', vi: 'Thiết kế Logo, Bộ Icon Vector & HUD' },
        details: {
          en: 'Scalable vector graphics, custom iconography, brand marks, and crisp SVG UI assets.',
          vi: 'Đồ họa vector sắc nét, thiết kế bộ icon riêng, nhận diện thương hiệu và xuất SVG chuẩn web.',
        },
      },
      {
        id: 'linux',
        name: { en: 'Linux (Fedora)', vi: 'Linux (Fedora)' },
        experience: { en: '2+ years', vi: '2+ năm' },
        projects: { en: 'Daily Driver, CLI Tools & Desktop Packaging', vi: 'Hệ điều hành chính, Công cụ CLI & Đóng gói Desktop' },
        details: {
          en: 'Bash/Zsh/Fish workflows, Git internals, Linux desktop packaging, and daily development environment.',
          vi: 'Làm việc thành thạo với Bash/Zsh/Fish, Git internals, đóng gói phần mềm Linux và quản trị hệ thống.',
        },
      },
      {
        id: 'aws',
        name: { en: 'AWS Cloud', vi: 'AWS Cloud' },
        experience: { en: '1+ year', vi: '1+ năm' },
        projects: { en: 'Cloud Hosting, Storage & Bot Deployment', vi: 'Triển khai dịch vụ Web, Lưu trữ & Bot' },
        details: {
          en: 'EC2 instance management, S3 static/media storage, Lambda basics, and deployment workflows.',
          vi: 'Quản lý máy chủ ảo EC2, lưu trữ S3, kiến thức nền tảng về Lambda và quy trình triển khai cloud.',
        },
      },
    ],
  },
  {
    categoryKey: 'pro',
    title: { en: 'Professional', vi: 'Kỹ năng chuyên môn' },
    items: [
      {
        id: 'problem-solving',
        name: { en: 'Problem Solving', vi: 'Giải quyết vấn đề' },
        experience: { en: 'Core Strength', vi: 'Thế mạnh cốt lõi' },
        projects: { en: 'Algorithm Optimization & Production Debugging', vi: 'Tối ưu thuật toán & Xử lý lỗi thực chiến' },
        details: {
          en: 'Root-cause debugging, performance profiling, algorithmic design, and quality assurance.',
          vi: 'Phân tích nguyên nhân gốc rễ, tối ưu hiệu năng, thiết kế thuật toán và đảm bảo chất lượng.',
        },
      },
      {
        id: 'ui-ux',
        name: { en: 'UI/UX Design', vi: 'Thiết kế UI/UX' },
        experience: { en: '2+ years', vi: '2+ năm' },
        projects: { en: 'Game Frontends, Desktop GUIs & Web Portfolios', vi: 'Giao diện Game, App Desktop & Web' },
        details: {
          en: 'Wireframing, visual hierarchy, editorial typography, responsive layouts, and user-centric flows.',
          vi: 'Xây dựng phân cấp thị giác, kiểu chữ biên tập, bố cục đa thiết bị và tối ưu luồng trải nghiệm.',
        },
      },
      {
        id: 'communication',
        name: { en: 'Communication', vi: 'Giao tiếp kỹ thuật' },
        experience: { en: 'Cross-functional Teams', vi: 'Làm việc liên phòng ban' },
        projects: { en: 'QA Bug Reports, Specs & Presentations', vi: 'Tài liệu kỹ thuật, Báo cáo QA & Thuyết trình' },
        details: {
          en: 'Clear issue documentation, cross-team collaboration between QA, engineering, and manufacturing.',
          vi: 'Viết tài liệu kỹ thuật rõ ràng, phối hợp hiệu quả giữa đội phát triển, kiểm thử và vận hành sản xuất.',
        },
      },
      {
        id: 'project-management',
        name: { en: 'Project Management', vi: 'Quản lý dự án' },
        experience: { en: 'Academic & Industry', vi: 'Học thuật & Doanh nghiệp' },
        projects: { en: 'Competition Releases & Process Optimization', vi: 'Dự án cuộc thi & Tối ưu quy trình sản xuất' },
        details: {
          en: 'Agile iteration, milestone planning, Git release workflows, and operational quality tracking.',
          vi: 'Lập kế hoạch theo giai đoạn, quản lý phiên bản với Git và theo dõi chất lượng vận hành.',
        },
      },
      {
        id: 'team-leadership',
        name: { en: 'Team Leadership', vi: 'Làm việc & Dẫn dắt nhóm' },
        experience: { en: 'Club & Group Leads', vi: 'Dự án CLB & Nhóm' },
        projects: { en: 'CEEC Club Projects & University Capstone', vi: 'Dự án CLB CEEC & Đồ án chuyên ngành' },
        details: {
          en: 'Task delegation, code reviews, mentoring junior members, and keeping delivery on schedule.',
          vi: 'Phân chia đầu việc, review code, hỗ trợ thành viên mới và đảm bảo tiến độ bàn giao.',
        },
      },
      {
        id: 'english',
        name: { en: 'English', vi: 'Tiếng Anh' },
        experience: { en: 'Academic & Workplace', vi: 'Học tập & Công việc' },
        projects: { en: 'Open-Source Docs, Research & Collaboration', vi: 'Tài liệu mã nguồn mở, Nghiên cứu & Giao tiếp' },
        details: {
          en: 'Fluent reading and writing of technical specs, API documentation, and international collaboration.',
          vi: 'Đọc hiểu và viết tài liệu kỹ thuật, đặc tả mã nguồn mở và giao tiếp trong môi trường quốc tế.',
        },
      },
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 1,
    slug: 'uit-car-racing',
    filterGroup: 'game',
    technologies: ['C#', 'Unity Engine', 'Python', 'Unity Profiler'],
    thumbnail: { src: '/img/project1/project1-1.jpg', width: 1280, height: 656 },
    images: [
      {
        src: '/img/project1/project1-1.jpg',
        width: 1280,
        height: 656,
        caption: {
          en: 'UIT Car Racing simulation arena & HUD',
          vi: 'Đấu trường mô phỏng & giao diện HUD UIT Car Racing',
        },
      },
      {
        src: '/img/project1/project1-2.jpg',
        width: 1280,
        height: 656,
        caption: {
          en: 'Autonomous track navigation & camera telemetry',
          vi: 'Đường đua xe tự hành & góc nhìn xử lý ảnh thời gian thực',
        },
      },
      {
        src: '/img/project1/project1-3.jpg',
        width: 1280,
        height: 656,
        caption: {
          en: 'Multi-obstacle course & real-time scoring system',
          vi: 'Hệ thống chướng ngại vật & chấm điểm trực tiếp',
        },
      },
    ],
    link: 'https://www.youtube.com/watch?v=FvJYfd1q2KQ&t=2750s',
    videoEmbed: 'https://www.youtube-nocookie.com/embed/FvJYfd1q2KQ?start=2750&autoplay=1',
    en: {
      title: 'UIT Car Racing — Professional Board',
      category: 'Game Development',
      client: 'CEEC — Computer Engineering Embedded Club (UIT)',
      completionDate: '2020 – 2024',
      summary:
        'High-performance Unity 3D autonomous vehicle simulation platform built for the annual UIT Car Racing tournament.',
      paragraphs: [
        'UIT Car Racing — Professional Board is a flagship simulation platform developed collaboratively from 2020 to 2024, undergoing a major architectural leap in 2023 under the mentorship of Mr. Phong to achieve competition-grade stability and frame pacing.',
        'Built for the annual autonomous racing tournament hosted by the Faculty of Computer Engineering (UIT - VNU-HCMC), the simulator challenges teams to control virtual cars through complex tracks and dynamic obstacles using real-time computer vision and control algorithms.',
        'I led the frontend architecture and frame-rate optimization while contributing to backend telemetry, ensuring deterministic, low-latency gameplay during live tournament broadcasts.',
      ],
      highlights: [
        'Redesigned responsive tournament HUD, camera switching, and telemetry overlays',
        'Eliminated CPU/GC spikes via Unity Profiler for rock-solid simulation FPS',
        'Implemented new track mechanics and live referee tooling for tournament stages',
        'Resolved edge-case physics and socket synchronization bugs under competition load',
      ],
    },
    vi: {
      title: 'UIT Car Racing — Bảng Chuyên Nghiệp',
      category: 'Phát triển Game & Mô phỏng',
      client: 'CLB Kỹ thuật Máy tính Nhúng (CEEC - UIT)',
      completionDate: '2020 – 2024',
      summary:
        'Nền tảng mô phỏng đua xe tự hành 3D hiệu năng cao trên Unity phục vụ giải đấu thường niên UIT Car Racing.',
      paragraphs: [
        'UIT Car Racing — Bảng Chuyên Nghiệp là dự án mô phỏng trọng điểm được phát triển liên tục từ 2020 đến 2024, với bước lột xác toàn diện về kiến trúc vào năm 2023 dưới sự cố vấn của anh Phong nhằm đạt độ ổn định chuẩn thi đấu chuyên nghiệp.',
        'Phục vụ cuộc thi lập trình xe tự hành thường niên của Khoa Kỹ thuật Máy tính (ĐH CNTT - ĐHQG-HCM), nền tảng cho phép các đội thi điều khiển xe ảo vượt địa hình và chướng ngại vật phức tạp bằng thuật toán xử lý ảnh và điều khiển thời gian thực.',
        'Mình đảm nhận vai trò thiết kế kiến trúc Front-End và tối ưu hóa hiệu năng, đồng thời đóng góp vào hệ thống Back-End để đảm bảo trải nghiệm mượt mà, độ trễ thấp trong suốt các trận đấu trực tiếp.',
      ],
      highlights: [
        'Thiết kế mới giao diện HUD trực quan, hệ thống góc quay trọng tài và bảng thông số',
        'Phân tích chuyên sâu với Unity Profiler để loại bỏ giật khung hình và tối ưu bộ nhớ',
        'Bổ sung cơ chế đường đua mới tăng tính chiến thuật và hấp dẫn cho giải đấu',
        'Kiểm thử và xử lý triệt để các lỗi đồng bộ vật lý & kết nối trong môi trường thi đấu',
      ],
    },
  },
  {
    id: 2,
    slug: 'remake-git-fourchette',
    filterGroup: 'app',
    technologies: ['Python', 'PyQt6', 'GitPython', 'PySide6', 'Linux Desktop'],
    thumbnail: { src: '/img/project4/project4-1.png', width: 1440, height: 849 },
    images: [
      {
        src: '/img/project4/project4-1.png',
        width: 1440,
        height: 849,
        caption: {
          en: 'Refreshed Git repository graph & commit inspector',
          vi: 'Giao diện quản lý nhánh & lịch sử commit trực quan',
        },
      },
      {
        src: '/img/project4/project4-2.png',
        width: 1446,
        height: 854,
        caption: {
          en: 'Streamlined PAT authentication & credential manager',
          vi: 'Trình quản lý xác thực PAT & thông báo trạng thái tức thì',
        },
      },
    ],
    link: 'https://github.com/imnotnahn/remakeGitFourchette',
    en: {
      title: 'Remake Git Fourchette',
      category: 'Desktop Application',
      client: 'Personal Open-Source Project',
      completionDate: 'April 2025',
      summary:
        'Modernized PyQt6 Git desktop client for Linux featuring one-step PAT authentication and smart credential health checks.',
      paragraphs: [
        'Remake Git Fourchette reimagines a lightweight Linux Git GUI client to streamline daily repository workflows, authentication security, and developer ergonomics.',
        'Instead of wrestling with terminal credential prompts or expired tokens silently failing mid-push, this remake integrates native Personal Access Token (PAT) lifecycle management right into the desktop interface.',
      ],
      highlights: [
        'One-time Git authentication setup through a clean, guided PyQt6 dialog',
        'Persistent and secure PAT configuration integrated directly with Git config',
        'Instant visual diagnostics whenever stored credentials expire or lose scope',
        'Quick credential rotation from the File menu without interrupting active work',
      ],
    },
    vi: {
      title: 'Remake Git Fourchette',
      category: 'Ứng dụng Desktop',
      client: 'Dự án Mã nguồn mở Cá nhân',
      completionDate: 'Tháng 04/2025',
      summary:
        'Ứng dụng quản lý Git giao diện PyQt6 trên Linux với cơ chế xác thực PAT một chạm và cảnh báo token thông minh.',
      paragraphs: [
        'Remake Git Fourchette là dự án tái thiết kế và nâng cấp công cụ quản lý kho mã nguồn Git trên Linux, tập trung vào tốc độ thao tác, bảo mật xác thực và trải nghiệm mượt mà cho lập trình viên.',
        'Ứng dụng giải quyết triệt để sự bất tiện khi phải nhập lại thông tin đăng nhập hoặc gặp lỗi token hết hạn ngầm trong lúc push/pull code.',
      ],
      highlights: [
        'Thiết lập xác thực Git chỉ một lần duy nhất qua hộp thoại trực quan',
        'Lưu trữ an toàn Personal Access Token (PAT) đồng bộ với cấu hình Git cho các phiên sau',
        'Tự động phát hiện và thông báo tức thì ngay khi thông tin xác thực không còn hợp lệ',
        'Cập nhật nhanh token mới ngay trong menu File mà không làm gián đoạn luồng làm việc',
      ],
    },
  },
  {
    id: 3,
    slug: 'terminal-note-cli',
    filterGroup: 'linux',
    technologies: ['Python', 'Click', 'Rich', 'PyPI', 'Linux CLI'],
    thumbnail: { src: '/img/project2/project2.png', width: 1187, height: 829 },
    images: [
      {
        src: '/img/project2/project2.png',
        width: 1187,
        height: 829,
        caption: {
          en: 'Rich terminal table layout with color-coded tags',
          vi: 'Hiển thị danh sách ghi chú trên terminal với nhãn màu trực quan',
        },
      },
      {
        src: '/img/project2/project2-1.png',
        width: 1187,
        height: 829,
        caption: {
          en: 'Fast CLI filtering, search, and attachment handling',
          vi: 'Tìm kiếm, lọc theo tag và đính kèm tệp trực tiếp từ dòng lệnh',
        },
      },
      {
        src: '/img/project2/project2-2.png',
        width: 1190,
        height: 877,
        caption: {
          en: 'Note analytics, reminders & multi-format export',
          vi: 'Thống kê ghi chú, nhắc hẹn và xuất ra Markdown/HTML',
        },
      },
    ],
    link: 'https://github.com/imnotnahn/wnote',
    en: {
      title: 'Terminal Note CLI',
      category: 'Linux & CLI Tool',
      client: 'Published on PyPI',
      completionDate: '2025',
      summary:
        'Feature-rich Python CLI package on PyPI for managing tagged notes, attachments, and reminders directly inside your terminal.',
      paragraphs: [
        'Terminal Note CLI is an open-source Python utility published on PyPI (pip install terminal-note) crafted for developers who live in the terminal and want zero-friction note organization.',
      ],
      highlights: [
        'Create, inspect, edit (in Vim/Nano/$EDITOR), and delete notes from the shell',
        'Organize knowledge with custom color-coded tags and instant full-text search',
        'Attach local files or directories to notes and launch them directly',
        'Built-in usage statistics, scheduled reminders, and Markdown / HTML / TXT export',
      ],
    },
    vi: {
      title: 'Terminal Note CLI',
      category: 'Công cụ Linux & CLI',
      client: 'Phát hành trên PyPI',
      completionDate: '2025',
      summary:
        'Thư viện Python trên PyPI giúp quản lý ghi chú, gắn thẻ màu, đính kèm tệp và nhắc việc ngay trong cửa sổ Terminal.',
      paragraphs: [
        'Terminal Note CLI là gói công cụ mã nguồn mở đã được phát hành trên PyPI (pip install terminal-note), dành cho lập trình viên yêu thích sự gọn nhẹ và tốc độ của dòng lệnh.',
      ],
      highlights: [
        'Tạo, xem, chỉnh sửa bằng trình soạn thảo yêu thích (Vim, Nano...) và xóa ghi chú tức thì',
        'Phân loại thông minh với hệ thống Tag tùy chỉnh màu sắc và tìm kiếm toàn văn nhanh',
        'Đính kèm tệp tin hoặc thư mục vào ghi chú và mở trực tiếp từ CLI',
        'Tích hợp thống kê phân tích, hẹn giờ nhắc việc và xuất dữ liệu sang Markdown, HTML, Text',
      ],
    },
  },
  {
    id: 4,
    slug: 'portfolio-and-blog',
    filterGroup: 'web',
    technologies: ['Astro', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Three.js'],
    thumbnail: { src: '/img/project3/project3.png', width: 1906, height: 955 },
    images: [
      {
        src: '/img/project3/project3.png',
        width: 1906,
        height: 955,
        caption: {
          en: 'Personal site & visual storytelling layout',
          vi: 'Không gian mở đầu & bố cục kể chuyện trực quan',
        },
      },
      {
        src: '/img/project3/project3-1.png',
        width: 1906,
        height: 955,
        caption: {
          en: 'Experience site',
          vi: 'Khu vực kinh nghiệm làm việc',
        },
      },
      {
        src: '/img/project3/project3-2.png',
        width: 1280,
        height: 641,
        caption: {
          en: 'Blog site',
          vi: 'Khu vực trưng bày ảnh và viết blog',
        },
      },
    ],
    link: 'https://imnahn.io.vn/',
    en: {
      title: 'Personal Website & Tech Blog (imnahn.io.vn)',
      category: 'Web Engineering & Editorial Design',
      client: 'Personal Brand Platform',
      completionDate: '2024 – 2025',
      summary:
        'Editorial personal hub and technical blog built with Astro, Tailwind CSS, and Supabase for writing and photography.',
      paragraphs: [
        'My personal web hub and technical blog at imnahn.io.vn combines calm, reader-first editorial design with a clean publishing workflow for technical articles and photography galleries.',
      ],
      highlights: [
        'Static-first Astro architecture deployed on Cloudflare Pages with zero runtime bloat',
        'Dynamic blog publishing and gallery management backed by Supabase',
        'Warm Charcoal and Warm Paper themes designed for comfortable long-form reading',
        'Optimized media delivery, clean semantic SEO, and structured Schema.org metadata',
      ],
    },
    vi: {
      title: 'Website Cá Nhân & Blog Công Nghệ (imnahn.io.vn)',
      category: 'Thiết kế Web & Biên tập Nội dung',
      client: 'Nền tảng Thương hiệu Cá nhân',
      completionDate: '2024 – 2025',
      summary:
        'Không gian số và blog kỹ thuật xây dựng bằng Astro, Tailwind CSS và Supabase cho bài viết và thư viện nhiếp ảnh.',
      paragraphs: [
        'Website cá nhân và blog kỹ thuật tại imnahn.io.vn được thiết kế theo phong cách biên tập trầm ấm, tập trung vào trải nghiệm đọc bài viết dài và trưng bày nhiếp ảnh.',
      ],
      highlights: [
        'Kiến trúc tĩnh Astro triển khai trên Cloudflare Pages tối ưu tốc độ tải trang',
        'Quản lý bài viết và thư viện ảnh động thông qua nền tảng Supabase',
        'Hai giao diện Warm Charcoal và Warm Paper dịu mắt khi đọc lâu',
        'Tối ưu hóa tải hình ảnh/media, SEO ngữ nghĩa và dữ liệu cấu trúc Schema.org',
      ],
    },
  },
  {
    id: 5,
    slug: 'discord-game-utility-bot',
    filterGroup: 'app',
    technologies: ['Python', 'discord.py', 'Google Gemini API', 'asyncio'],
    thumbnail: { src: '/img/project5/project5-1.png', width: 1253, height: 848 },
    images: [
      {
        src: '/img/project5/project5-1.png',
        width: 1253,
        height: 848,
        caption: {
          en: 'Interactive multiplayer board games inside Discord',
          vi: 'Hệ thống cờ bàn nhiều người chơi ngay trong kênh Discord',
        },
      },
      {
        src: '/img/project5/project5-2.png',
        width: 1265,
        height: 821,
        caption: {
          en: 'Turn-based tactical combat & game state rendering',
          vi: 'Chế độ đấu chiến thuật theo lượt & kết xuất bàn cờ trực tiếp',
        },
      },
      {
        src: '/img/project5/project5-3.png',
        width: 1263,
        height: 850,
        caption: {
          en: 'Conversational AI assistant powered by Google Gemini',
          vi: 'Trợ lý hội thoại AI tích hợp Google Gemini API',
        },
      },
      {
        src: '/img/project5/project5-4.png',
        width: 1264,
        height: 798,
        caption: {
          en: 'Voice channel automation & language learning drills',
          vi: 'Quản lý kênh thoại tự động & tính năng luyện ngoại ngữ',
        },
      },
    ],
    link: 'https://github.com/imnotnahn/discordbot',
    en: {
      title: 'Discord Game & AI Utility Bot',
      category: 'Bot & AI Integration',
      client: 'Community Server Project',
      completionDate: 'March 2025',
      summary:
        'Async Python Discord bot featuring Vietnamese board games, turn-based tactics, voice management, and Gemini AI chat.',
      paragraphs: [
        'Built on asynchronous discord.py, this multi-purpose bot turns Discord communities into interactive arenas for classic board games, daily learning, and AI assistance.',
      ],
      highlights: [
        'Multiplayer Board Games: Xiangqi (Cờ Tướng), Go (Cờ Vây), Ludo (Cờ Cá Ngựa), and tactical turn-based modes directly in chat',
        'Google Gemini AI: Context-aware conversational assistant and Q&A right inside server threads',
        'Language Practice: Personalized vocabulary and language learning workflows',
        'Voice Automation: Smart voice channel administration and audio controls',
      ],
    },
    vi: {
      title: 'Discord Bot Giải Trí & Trợ Lý AI',
      category: 'Phát triển Bot & AI',
      client: 'Dự án Cộng đồng',
      completionDate: 'Tháng 03/2025',
      summary:
        'Bot Discord đa năng viết bằng Python bất đồng bộ: chơi Cờ Tướng/Cờ Vây/Cá Ngựa, đấu chiến thuật, học ngoại ngữ và chat với Gemini AI.',
      paragraphs: [
        'Được phát triển trên nền tảng discord.py bất đồng bộ (asyncio), bot biến máy chủ Discord thành không gian giải trí, học tập và tương tác AI toàn diện.',
      ],
      highlights: [
        'Kho Cờ Bàn Kinh Điển: Thách đấu bạn bè các bộ môn Cờ Tướng, Cờ Vây, Cờ Cá Ngựa và game chiến thuật theo lượt ngay trên kênh chat',
        'Tích hợp Google Gemini API: Trò chuyện, hỏi đáp và hỗ trợ thông minh theo ngữ cảnh',
        'Hỗ trợ Học Ngoại Ngữ: Đăng ký lộ trình và luyện tập từ vựng cá nhân hóa',
        'Quản trị Kênh Thoại: Tự động hóa điều khiển phòng voice và cấu hình âm thanh linh hoạt',
      ],
    },
  },
  {
    id: 6,
    slug: 'lalearn',
    filterGroup: 'app',
    technologies: ['Kotlin', 'Jetpack Compose', 'Material 3', 'SQLite', 'Android'],
    thumbnail: { src: '/img/project6/project6.png', width: 0, height: 0 },
    images: [
      {
        src: '/img/project6/project6.png',
        width: 0,
        height: 0,
        caption: {
          en: 'Daily study dashboard & HSK 3.0 progress overview',
          vi: 'Màn hình học mỗi ngày & theo dõi tiến độ HSK 3.0',
        },
      },
      {
        src: '/img/project6/project6-1.png',
        width: 0,
        height: 0,
        caption: {
          en: 'Bilingual dictionary & interactive Hanzi stroke practice',
          vi: 'Từ điển song ngữ Việt – Anh & luyện viết thứ tự nét chữ Hán',
        },
      },
    ],
    link: 'https://github.com/imnotnahn/LaLearn',
    en: {
      title: 'LaLearn',
      category: 'Mobile Application',
      client: 'Personal Open-Source Project',
      completionDate: 'December 2026',
      summary:
        'An offline Android app for learning 10,000+ HSK 3.0 Chinese words with bilingual Vietnamese–English meanings, interactive practice modes, and Hanzi stroke writing.',
      paragraphs: [
        'LaLearn is built for Vietnamese learners studying Chinese from beginner to advanced levels (HSK 1–9), focusing on a distraction-free, 100% offline experience that works anywhere without an internet connection.',
        'Instead of overwhelming learners with raw dictionary dumps, the app separates concise everyday meanings for fast recall during quizzes from complete bilingual entries and stroke-order guidance inside the vocabulary library.',
      ],
      highlights: [
        'Full HSK 3.0 vocabulary (10,000+ words) with refined Vietnamese & English meanings',
        '7 interactive study modes: flashcards, multiple choice, typing, listening, tone drill, and matching',
        'Step-by-step Hanzi stroke animation, interactive writing pad, and offline pronunciation',
        'Daily streaks, mistake notebook, home screen widget, JSON backup, and seamless OTA updates',
      ],
    },
    vi: {
      title: 'LaLearn',
      category: 'Ứng dụng Di động',
      client: 'Dự án Mã nguồn mở Cá nhân',
      completionDate: 'Tháng 12/2026',
      summary:
        'Ứng dụng Android học hơn 10.000 từ vựng tiếng Trung HSK 3.0 hoàn toàn offline với nghĩa song ngữ Việt – Anh, nhiều chế độ luyện tập và tập viết nét chữ Hán.',
      paragraphs: [
        'LaLearn được xây dựng dành riêng cho người Việt học tiếng Trung từ cơ bản đến nâng cao (HSK 1–9), hướng tới trải nghiệm học tập gọn gàng, tập trung và hoạt động 100% ngoại tuyến ở mọi nơi.',
        'Thay vì hiển thị nghĩa dài dòng khó nhớ, ứng dụng tách rõ nghĩa thông dụng ngắn gọn khi ôn luyện trắc nghiệm và nghĩa chi tiết song ngữ kèm thứ tự nét viết trong thư viện tra cứu.',
      ],
      highlights: [
        'Trọn bộ hơn 10.000 từ vựng HSK 3.0 song ngữ Việt – Anh được chuẩn hóa sát nghĩa',
        '7 chế độ luyện tập: lật thẻ, trắc nghiệm, gõ Pinyin/chữ Hán, luyện nghe, thanh điệu và ghép cặp',
        'Mô phỏng thứ tự nét viết, bảng tập viết trực tiếp trên màn hình và phát âm ngoại tuyến',
        'Theo dõi chuỗi ngày học, sổ lỗi sai, widget màn hình chính, sao lưu JSON và tự cập nhật OTA',
      ],
    },
  },
];

export const TIMELINE_DATA: TimelineItem[] = [
  {
    id: 'tripod-2025',
    type: 'experience',
    date: { en: '4/2025 — 11/2026', vi: '4/2025 — 11/2026' },
    title: {
      en: 'Intelligent Manufacturing Engineer',
      vi: 'Kỹ sư Sản xuất Thông minh (Intelligent Manufacturing)',
    },
    organization: {
      en: 'Tripod Technology Corporation',
      vi: 'Tập đoàn Tripod Technology',
    },
    description: {
      en: 'Commissioned, calibrated, and supported 300+ industrial machines (X-ray and laser drilling systems with optical/vision alignment) on the factory floor. Collaborated with Production, Process, MES teams, and software vendors on parameter accuracy, rapid onsite troubleshooting, SOP authoring, and Excel VBA tools for Lean Production and paperless workflows.',
      vi: 'Lắp đặt, hiệu chuẩn và hỗ trợ vận hành hơn 300 máy công nghiệp (hệ thống khoan X-ray và laser dùng căn chỉnh quang học/thị giác) trực tiếp tại nhà xưởng. Phối hợp cùng đội Sản xuất, Quy trình, MES và nhà cung cấp phần mềm về độ chính xác tham số, xử lý sự cố tại chỗ, biên soạn SOP và phát triển công cụ Excel VBA cho sản xuất tinh gọn (Lean) và chuyển đổi không giấy tờ.',
    },
  },
  {
    id: 'uit-degree',
    type: 'education',
    date: { en: '9/2020 — 9/2025', vi: '9/2020 — 9/2025' },
    title: {
      en: 'Bachelor of Computer Engineering',
      vi: 'Cử nhân ngành Kỹ thuật Máy tính',
    },
    organization: {
      en: 'University of Information Technology (VNU-HCMC)',
      vi: 'Trường Đại học Công nghệ Thông tin (ĐHQG-HCM)',
    },
    description: {
      en: 'Graduated in Computer Engineering with hands-on focus on embedded software, systems programming, and interactive simulation (UIT Car Racing). TOEIC: 650 (L&R), 270 (S&W).',
      vi: 'Tốt nghiệp ngành Kỹ thuật Máy tính; tham gia phát triển nền tảng mô phỏng giải đua xe tự hành UIT Car Racing tại CLB CEEC. Chứng chỉ TOEIC: 650 (Nghe & Đọc), 270 (Nói & Viết).',
    },
  },
  {
    id: 'tepbac-intern',
    type: 'experience',
    date: { en: '10/2023 — 1/2024', vi: '10/2023 — 1/2024' },
    title: {
      en: 'Intern IoT Device Tester',
      vi: 'Thực tập sinh Kiểm thử Thiết bị IoT',
    },
    organization: {
      en: 'Tép Bạc JSC',
      vi: 'Công ty Cổ phần Tép Bạc (Tép Bạc JSC)',
    },
    description: {
      en: 'Tested and validated IoT devices to support timely product releases. Built a browser web extension for simultaneous IoT device testing, reducing testing time and improving team productivity.',
      vi: 'Kiểm thử và xác thực thiết bị IoT phục vụ các đợt phát hành sản phẩm đúng tiến độ. Phát triển tiện ích mở rộng trình duyệt (Web Extension) hỗ trợ kiểm thử đồng thời nhiều thiết bị IoT, rút ngắn thời gian và tăng năng suất kiểm thử.',
    },
  },
];

export const PROJECT_FILTERS = [
  { key: 'all', label: { en: 'All', vi: 'Tất cả' } },
  { key: 'game', label: { en: 'Game Dev', vi: 'Làm Game' } },
  { key: 'linux', label: { en: 'Linux & CLI', vi: 'Linux & CLI' } },
  { key: 'app', label: { en: 'App & Bot', vi: 'Ứng dụng & Bot' } },
  { key: 'web', label: { en: 'Web', vi: 'Thiết kế Web' } },
] as const;
