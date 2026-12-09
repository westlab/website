import { getNavPages } from './pages';
import { localize } from './localize';
import { t, localizePath, stripLang, type Lang } from '../i18n/ui';

// ヘッダーのナビ構成（Header）とパンくず（Breadcrumb）が共有する階層。
// 第1階層は src/data/pages.yaml、ドロップダウンのサブページはここで定義する。

export interface NavLink {
  label: string;
  href: string;
}

export interface NavItem extends NavLink {
  subs: NavLink[];
}

type UiKey = Parameters<typeof t>[1];

// ドロップダウンを持つナビ項目のサブページ（キーは pages.yaml の id）
const children: Record<string, { key: UiKey; href: string }[]> = {
  research: [
    { key: 'nav.research.about', href: '/research/' },
    { key: 'nav.research.videos', href: '/videos/' },
  ],
  members: [
    { key: 'nav.members.current', href: '/members/' },
    { key: 'nav.members.alumni', href: '/alumni/' },
  ],
  standardization: [
    { key: 'nav.standardization.about', href: '/standardization/' },
    { key: 'nav.standardization.ieee1451', href: '/standardization/ieee-1451-1-6/' },
    { key: 'nav.standardization.ieee2992', href: '/standardization/ieee-2992/' },
  ],
};

// path が href のページ、またはその配下か（URL の前方一致）。Header の現在地表示とパンくずが共有する
// path と href は言語プレフィックスを外した ja 形式で比べる（/en/ がホームの前方一致で全ページに当たらないようにする）
export function isWithin(path: string, href: string): boolean {
  const p = stripLang(path);
  const h = stripLang(href);
  return h === '/' ? p === '/' : p.startsWith(h);
}

export async function getNavItems(lang: Lang): Promise<NavItem[]> {
  const pages = await getNavPages();
  return pages.map((page) => ({
    label: localize(page.data, 'title', lang),
    href: localizePath(lang, page.data.href),
    subs: (children[page.id] ?? []).map((sub) => ({ label: t(lang, sub.key), href: localizePath(lang, sub.href) })),
  }));
}

// path のページまでの階層（ホームと path 自身を含む）。
// ナビに無いページ（研究詳細など）は current を渡すと、URL の前方一致で最も深いナビ項目の下に置く。
export async function getBreadcrumb(lang: Lang, path: string, current?: NavLink): Promise<NavLink[]> {
  const home = { label: t(lang, 'nav.home'), href: localizePath(lang, '/') };
  // 親と同じ href のサブページ（/research/ /members/）は親と同名なので、親の1階層として扱う
  const items = await getNavItems(lang);
  const trails: NavLink[][] = [];
  for (const item of items) {
    const parent = { label: item.label, href: item.href };
    trails.push([parent]);
    for (const sub of item.subs) if (sub.href !== item.href) trails.push([parent, sub]);
  }

  // ナビの表記（IEEE 2992）と、ページの正式な題（IEEE 2992-2025）が違うときは、current の表記を優先する
  const exact = trails.find((trail) => trail.at(-1)!.href === path);
  if (exact) return [home, ...exact.slice(0, -1), current ?? exact.at(-1)!];

  const parent = trails
    .filter((trail) => isWithin(path, trail.at(-1)!.href))
    .sort((a, b) => b.at(-1)!.href.length - a.at(-1)!.href.length)[0];
  return [home, ...(parent ?? []), ...(current ? [current] : [])];
}
