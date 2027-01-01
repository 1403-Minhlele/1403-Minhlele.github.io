export type StudyGroup = 'Core CS' | 'Systems & Net';

export type StudyIcon = 'tree' | 'cpu' | 'database' | 'terminal' | 'network';

export interface StudySubject {
  slug: string;
  index: string;
  code: string;
  group: StudyGroup;
  name: string;
  englishName: string;
  description: string;
  tags: string[];
  formats: string[];
  icon: StudyIcon;
}

export const STUDY_SUBJECTS: StudySubject[] = [
  {
    slug: 'dsa',
    index: '01',
    code: 'CORE CS · DSA',
    group: 'Core CS',
    name: 'DSA',
    englishName: 'Cấu trúc dữ liệu & Giải thuật',
    description:
      'Danh sách liên kết, cây tìm kiếm, đồ thị, sắp xếp, quy hoạch động và phân tích độ phức tạp.',
    tags: ['array-list', 'tree-graph', 'sorting', 'dp'],
    formats: ['Notes', 'Code', 'Cheatsheet'],
    icon: 'tree',
  },
  {
    slug: 'he-dieu-hanh',
    index: '02',
    code: 'SYSTEMS · OS',
    group: 'Systems & Net',
    name: 'Hệ điều hành',
    englishName: 'Operating Systems',
    description:
      'Tiến trình, luồng, lập lịch CPU, đồng bộ hóa, deadlock, quản lý bộ nhớ ảo và hệ thống tập tin.',
    tags: ['process', 'scheduling', 'virtual-mem', 'fs'],
    formats: ['Notes', 'Slides', 'Labs'],
    icon: 'cpu',
  },
  {
    slug: 'co-so-du-lieu',
    index: '03',
    code: 'DATA · DBMS',
    group: 'Core CS',
    name: 'Cơ sở dữ liệu',
    englishName: 'Database Systems',
    description:
      'Mô hình quan hệ, đại số quan hệ, truy vấn SQL, chuẩn hóa lược đồ, index và quản lý giao tác.',
    tags: ['erd', 'sql', 'normalization', 'acid'],
    formats: ['Notes', 'SQL Labs', 'Practice'],
    icon: 'database',
  },
  {
    slug: 'lap-trinh-he-thong',
    index: '04',
    code: 'LOW-LEVEL · SYSPROG',
    group: 'Systems & Net',
    name: 'Lập trình hệ thống',
    englishName: 'System Programming',
    description:
      'Linux internals, system calls, file I/O cấp thấp, signals, IPC, tiến trình và cấu trúc bộ nhớ thực thi.',
    tags: ['syscalls', 'linux-c', 'ipc', 'signals'],
    formats: ['Notes', 'C Labs', 'References'],
    icon: 'terminal',
  },
  {
    slug: 'lap-trinh-mang-can-ban',
    index: '05',
    code: 'NETWORKING · NETPROG',
    group: 'Systems & Net',
    name: 'Lập trình mạng căn bản',
    englishName: 'Network Programming Fundamentals',
    description:
      'Socket TCP/UDP, mô hình Client-Server đa luồng, giao thức tầng ứng dụng (HTTP, SMTP, FTP), framing và bảo mật kênh truyền.',
    tags: ['tcp-udp', 'sockets', 'multithreading', 'client-server'],
    formats: ['Notes', 'Socket Labs', 'Docs'],
    icon: 'network',
  },
];
