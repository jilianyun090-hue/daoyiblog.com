export interface ArticleFactRow {
  dimension: string;
  fact: string;
  basis: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface ArticleSourceRef {
  label: string;
  ref: string;
}

export interface ArticleRelatedLink {
  label: string;
  href: string;
}

export interface Phase1ArticleContent {
  slug: string;
  directAnswer: string;
  factsTable: ArticleFactRow[];
  sections: ArticleSection[];
  limitations: string[];
  sources: ArticleSourceRef[];
  relatedLinks: ArticleRelatedLink[];
  authorTeam: 'DAOYIBLOG 网络工程编辑组';
  publishedAt: '2026-12-10';
  updatedAt: '2026-12-11';
}
