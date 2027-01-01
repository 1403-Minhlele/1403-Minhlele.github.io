export const PROFILE = {
  handle: 'krinoa',
  name: 'Lê Vũ Khánh Minh',
  role: 'Information Security Student at UIT',
  classCode: 'ATTT2025.2 · VNU-HCM',
  status: 'Forensics & CTF',
  about:
    'I investigate how artifacts, packets, and memory dumps tell the story of an incident. This blog is where I publish my CTF writeups, digital forensics notes, and security tooling.',
  github: 'https://github.com/1403-Minhlele',
  email: '25521106@gm.uit.edu.vn',
  location: 'Ho Chi Minh City, Vietnam',
};

export const SKILLS = [
  'Digital Forensics',
  'Network Forensics',
  'Memory Analysis',
  'Sleuthkit',
  'Wireshark',
  'Volatility 3',
  'Linux',
  'Python',
  'C / C++',
  'JavaScript',
  'React',
  'SQL',
];

export const PROJECTS = [
  {
    id: 'wucitief',
    name: 'wucitief',
    tag: 'CTF Archive',
    description:
      'Structured archive of CTF writeups spanning PicoCTF, BKISC, CyberDefenders, and forensics investigations.',
    highlights: [
      'Organized by platform and forensic domain (disk, memory, network, stego)',
      'Upstream source repository synced with this static Astro blog',
    ],
    stack: ['Markdown', 'DFIR', 'PCAP', 'Sleuthkit'],
    url: 'https://github.com/1403-Minhlele/wucitief',
  },
  {
    id: 'memdump-toolkit',
    name: 'Memdump_toolkit',
    tag: 'DFIR Tooling',
    description:
      'Memory dump acquisition and automated triage utilities built to streamline forensic artifact extraction.',
    highlights: [
      'Automates repetitive memory triage commands and artifact collection',
      'Designed for fast CTF and incident-response workflows',
    ],
    stack: ['Python', 'Memory Forensics', 'CLI'],
    url: 'https://github.com/1403-Minhlele/Memdump_toolkit',
  },
  {
    id: 'doannt106',
    name: 'DoAnNT106',
    tag: 'Network App',
    description:
      'Real-time multiplayer Chess & Caro desktop platform with custom TCP protocol, gateway server, and MySQL auth.',
    highlights: [
      'Custom framed TCP protocol with matchmaking, lobby, and game state sync',
      'Least-privilege MySQL authentication and WinForms desktop UI',
    ],
    stack: ['C#', '.NET', 'TCP Sockets', 'MySQL'],
    url: 'https://github.com/xthinh64/DoAnNT106',
  },
  {
    id: 'scholar-scraper',
    name: 'scholar_scraper',
    tag: 'Automation',
    description:
      'Automated research metadata & citation collector designed for structured academic literature review.',
    highlights: [
      'Extracts paper metadata, citations, and abstracts into structured exports',
      'Built for reproducible academic research pipelines',
    ],
    stack: ['Python', 'Scraping', 'Data'],
    url: 'https://github.com/1403-Minhlele/scholar_scraper',
  },
];

export const TOOLKIT = [
  {
    group: 'Disk & File Forensics',
    items: ['The Sleuth Kit (mmls, fls, icat)', 'Autopsy', 'FTK Imager', 'binwalk', 'exiftool'],
  },
  {
    group: 'Memory & Network',
    items: ['Volatility 3', 'Wireshark / tshark', 'NetworkMiner', 'tcpdump', 'Scapy'],
  },
  {
    group: 'Scripting & Dev',
    items: ['Python 3', 'Bash / Zsh', 'C / C++', 'Astro & Tailwind', 'Git / Linux'],
  },
];

export const EDUCATION = [
  {
    school: 'University of Information Technology (UIT) — VNU-HCM',
    program: 'Information Security · ATTT2025.2',
    period: '2025 — Present',
  },
];

export const TIMELINE = [
  {
    date: '2026',
    title: 'CTF Forensics & Incident Analysis',
    detail: 'Published forensics writeups across PicoCTF, BKISC, CyberDefenders, and HoldTheFlag.',
  },
  {
    date: 'Sep 2026',
    title: 'Memdump_toolkit',
    detail: 'Built open-source helper toolkit for memory dump inspection and forensic workflows.',
  },
  {
    date: '2025 — 2026',
    title: 'UIT Information Security (ATTT2025.2)',
    detail: 'Focused on Operating Systems, Computer Networks, Cryptography, and Digital Forensics.',
  },
];
