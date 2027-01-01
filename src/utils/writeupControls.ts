import rawControls from '../data/writeup-controls.json';

export interface ItemControlEntry {
  hidden?: boolean;
  locked?: boolean;
  lockReason?: string;
}

export type WriteupControlEntry = ItemControlEntry;

export interface SectionControlBlock {
  globalLock?: {
    enabled?: boolean;
    message?: string;
  };
  controls?: Record<string, ItemControlEntry>;
}

export interface SiteControlsManifest {
  updatedAt?: string;
  globalLock?: {
    enabled?: boolean;
    message?: string;
  };
  controls?: Record<string, ItemControlEntry>;
  study?: SectionControlBlock;
  projects?: SectionControlBlock;
}

const manifest = rawControls as SiteControlsManifest;

const DEFAULT_MESSAGES = {
  writeups: {
    global: 'All CTF writeups are temporarily locked by the administrator.',
    item: 'This writeup is currently locked by the author and unavailable for public reading.',
  },
  study: {
    global: 'Study Space is temporarily locked by the administrator.',
    item: 'Tài liệu môn học này hiện đang được khóa bởi quản trị viên.',
  },
  projects: {
    global: 'Projects & Tools are temporarily locked by the administrator.',
    item: 'This project repository is currently restricted by the author.',
  },
};

function getSectionBlock(section: 'writeups' | 'study' | 'projects'): SectionControlBlock {
  if (section === 'writeups') {
    return {
      globalLock: manifest.globalLock,
      controls: manifest.controls,
    };
  }
  return manifest[section] ?? {};
}

export function getSectionGlobalLock(section: 'writeups' | 'study' | 'projects') {
  const block = getSectionBlock(section);
  return {
    enabled: Boolean(block.globalLock?.enabled),
    message: block.globalLock?.message?.trim() || DEFAULT_MESSAGES[section].global,
  };
}

export function isItemHidden(section: 'writeups' | 'study' | 'projects', id: string): boolean {
  const block = getSectionBlock(section);
  return Boolean(block.controls?.[id]?.hidden);
}

export function getItemLockState(section: 'writeups' | 'study' | 'projects', id: string) {
  const globalLock = getSectionGlobalLock(section);
  const block = getSectionBlock(section);
  const entry = block.controls?.[id] ?? {};
  if (globalLock.enabled) {
    return {
      locked: true,
      isGlobal: true,
      reason: entry.lockReason?.trim() || globalLock.message,
    };
  }
  return {
    locked: Boolean(entry.locked),
    isGlobal: false,
    reason: entry.lockReason?.trim() || DEFAULT_MESSAGES[section].item,
  };
}

// Backward-compatible writeup helpers
export const getGlobalLockState = () => getSectionGlobalLock('writeups');
export const isWriteupHidden = (slug: string) => isItemHidden('writeups', slug);
export const getWriteupLockState = (slug: string) => getItemLockState('writeups', slug);

// Study Space helpers
export const getStudyGlobalLock = () => getSectionGlobalLock('study');
export const isStudyHidden = (slug: string) => isItemHidden('study', slug);
export const getStudyLockState = (slug: string) => getItemLockState('study', slug);

// Projects & Tools helpers
export const getProjectsGlobalLock = () => getSectionGlobalLock('projects');
export const isProjectHidden = (id: string) => isItemHidden('projects', id);
export const getProjectLockState = (id: string) => getItemLockState('projects', id);
