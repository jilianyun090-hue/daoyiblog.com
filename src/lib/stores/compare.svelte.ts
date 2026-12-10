export interface CompareState {
  slugs: string[];
  drawerOpen: boolean;
  maxItems: number;
}

const MAX_COMPARE = 4;

class CompareStore {
  slugs = $state<string[]>([]);
  drawerOpen = $state(false);
  maxItems = MAX_COMPARE;
  lastAnnouncement = $state('');

  has(slug: string): boolean {
    return this.slugs.includes(slug);
  }

  toggle(slug: string, name?: string) {
    if (this.slugs.includes(slug)) {
      this.slugs = this.slugs.filter((item) => item !== slug);
      this.lastAnnouncement = `已从对比栏移除 ${name ?? slug}`;
      return;
    }
    if (this.slugs.length >= MAX_COMPARE) {
      this.lastAnnouncement = `最多支持同时对比 ${MAX_COMPARE} 家机场，请先移除一项`;
      this.drawerOpen = true;
      return;
    }
    this.slugs = [...this.slugs, slug];
    this.lastAnnouncement = `已将 ${name ?? slug} 加入对比栏（当前 ${this.slugs.length}/${MAX_COMPARE}）`;
  }

  add(slug: string, name?: string) {
    if (!this.has(slug)) {
      this.toggle(slug, name);
    }
  }

  remove(slug: string) {
    this.slugs = this.slugs.filter((item) => item !== slug);
  }

  clear() {
    this.slugs = [];
    this.lastAnnouncement = '已清空对比清单';
  }

  openDrawer() {
    this.drawerOpen = true;
  }

  closeDrawer() {
    this.drawerOpen = false;
  }
}

export const compareStore = new CompareStore();
