export const languages = {
  ja: '日本語',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'ja';

export const ui = {
  ja: {
    'nav.research': '研究内容',
    'nav.members': 'メンバー',
    'nav.publications': '業績',
    'publications.fiscalYear': '年度',
    'publications.blockNav': '年度の範囲',
    'nav.applicants': '入室・見学',
    'nav.links': 'リンク',
    'nav.search': '検索',
    'nav.search.label': 'サイト内検索',
    'nav.research.about': '研究内容',
    'nav.research.videos': '研究紹介動画',
    'nav.members.current': 'メンバー',
    'nav.members.alumni': '卒業生',
    'nav.standardization.about': '技術標準化',
    'nav.standardization.ieee1451': 'IEEE 1451.1.6',
    'nav.standardization.ieee2992': 'IEEE 2992',
    'standardization.pager.label': '前後の規格',
    'standardization.pager.prev': '前の規格',
    'standardization.pager.next': '次の規格',
    'nav.menu.open': 'メニューを開く',
    'nav.menu.close': 'メニューを閉じる',
    'nav.skip': '本文へ移動',
    'nav.main': 'メイン',
    'common.more': '詳しく見る',
    'common.breadcrumb': 'パンくずリスト',
    'nav.home': 'ホーム',
    'research.topics.title': '研究トピック',
    'research.topics.lead': 'それぞれの詳細は以下をご覧ください。',
    'research.past.title': '過去の研究',
    'research.pager.label': '前後のトピック',
    'research.pager.prev': '前のトピック',
    'research.pager.next': '次のトピック',
    'research.past.lead': '過去の研究については以下をご参照ください。尚、各リンク先のWebサイトはプロジェクト終了当時のものです。あらかじめご了承ください。',
    'videos.lead': '西研究室の活動を紹介する動画をまとめています。',
    'videos.play': '動画を再生',
    'common.expand': '開く',
    'common.collapse': '閉じる',
    'common.backToTop': 'ページの先頭へ',
    'search.label': '検索結果',
    'search.form.label': '検索条件',
    'search.title': '「{q}」の検索結果',
    'search.count': '{n}件の結果が見つかりました',
    'search.empty': '「{q}」に一致する結果は見つかりませんでした。別のキーワードでお試しください。',
    'search.prompt': 'キーワードを入力してください。',
    'search.unavailable': '検索は公開サイトでのみ利用できます。',
    'search.noscript': '検索を使うには JavaScript を有効にしてください。',
    'search.loading': '検索しています…',
    'search.page.prev': '前へ',
    'search.page.next': '次へ',
    'search.page.nav': '検索結果のページ',
    'search.page.go': '{n}ページ目',
    'notfound.title': 'ページが見つかりません',
    'notfound.lead': 'お探しのページは移動または削除された可能性があります。',
    'notfound.home': 'トップページへ戻る',
    'notfound.search': 'サイト内を検索する',
    'home.hero.title': 'Welcome to West Lab.',
    'home.hero.lead': 'Exploit The Future Computing and Networking',
  },
  en: {
    'nav.research': 'Research',
    'nav.members': 'Members',
    'nav.publications': 'Publications',
    'publications.fiscalYear': '',
    'publications.blockNav': 'Year range',
    'nav.applicants': 'Applicants',
    'nav.links': 'Links',
    'nav.search': 'Search',
    'nav.search.label': 'Site search',
    'nav.research.about': 'Research',
    'nav.research.videos': 'Videos',
    'nav.members.current': 'Members',
    'nav.members.alumni': 'Alumni',
    'nav.standardization.about': 'Standardization',
    'nav.standardization.ieee1451': 'IEEE 1451.1.6',
    'nav.standardization.ieee2992': 'IEEE 2992',
    'standardization.pager.label': 'Adjacent standards',
    'standardization.pager.prev': 'Previous standard',
    'standardization.pager.next': 'Next standard',
    'nav.menu.open': 'Open menu',
    'nav.menu.close': 'Close menu',
    'nav.skip': 'Skip to main content',
    'nav.main': 'Main',
    'common.more': 'Learn more',
    'common.breadcrumb': 'Breadcrumb',
    'nav.home': 'Home',
    'research.topics.title': 'Research Topics',
    'research.topics.lead': 'See each topic below for details.',
    'research.past.title': 'Past Research',
    'research.pager.label': 'Adjacent topics',
    'research.pager.prev': 'Previous topic',
    'research.pager.next': 'Next topic',
    'research.past.lead': 'For past research, see the links below. Note that the linked websites remain as they were when each project ended.',
    'videos.lead': 'Videos introducing the activities of Nishi Laboratory.',
    'videos.play': 'Play video',
    'common.expand': 'Read more',
    'common.collapse': 'Show less',
    'common.backToTop': 'Back to top',
    'search.label': 'Search results',
    'search.form.label': 'Search criteria',
    'search.title': 'Results for "{q}"',
    'search.count': 'Results found: {n}',
    'search.empty': 'No results found for "{q}". Try a different keyword.',
    'search.prompt': 'Enter a keyword to search.',
    'search.unavailable': 'Search is only available on the published site.',
    'search.noscript': 'Enable JavaScript to use search.',
    'search.loading': 'Searching…',
    'search.page.prev': 'Previous',
    'search.page.next': 'Next',
    'search.page.nav': 'Search result pages',
    'search.page.go': 'Page {n}',
    'notfound.title': 'Page not found',
    'notfound.lead': 'The page you are looking for may have been moved or deleted.',
    'notfound.home': 'Back to the home page',
    'notfound.search': 'Search this site',
    'home.hero.title': 'Welcome to West Lab.',
    'home.hero.lead': 'Exploit The Future Computing and Networking',
  },
} as const;

export function t(lang: Lang, key: keyof (typeof ui)['ja']): string {
  return ui[lang][key] ?? ui[defaultLang][key];
}

// ---------- パスの言語切り替え ----------
// ja は /、en は /en/ 配下。コード内のパスは ja 形式（/research/ など）で書き、表示時に localizePath を通す。

const EN_PREFIX = '/en';

// path（ja 形式）を lang のパスにする。すでに en のパスならそのまま返す
export function localizePath(lang: Lang, path: string): string {
  if (lang === 'ja') return path;
  return path === EN_PREFIX || path.startsWith(`${EN_PREFIX}/`) ? path : `${EN_PREFIX}${path}`;
}

// 現在のパスの言語（先頭が /en/ なら en）
export function langOfPath(path: string): Lang {
  return path === EN_PREFIX || path.startsWith(`${EN_PREFIX}/`) ? 'en' : 'ja';
}

// 言語プレフィックスを外した ja 形式のパス
export function stripLang(path: string): string {
  if (langOfPath(path) === 'ja') return path;
  return path.slice(EN_PREFIX.length) || '/';
}

// 同じページの別言語の URL（パスのみ）
export function counterpartPath(path: string, to: Lang): string {
  return localizePath(to, stripLang(path));
}

// ---------- データ値の表示ラベル ----------
// データの値（allowed-values.json のキー）は日本語のまま。en ページでは表示だけ英語にする。

export const gradeLabels: Record<string, string> = {
  博士課程: 'Doctoral Students',
  修士課程: "Master's Students",
  学部生: 'Undergraduate Students',
};

export const publicationCategoryLabels: Record<string, string> = {
  論文誌: 'Journal',
  '国際会議/査読付収録論文': 'International conference / peer-reviewed papers',
  '国内研究会/収録論文/口頭発表等': 'Domestic workshops / non-reviewed papers / Oral Presentation',
  講演等: 'Lectures/Speeches',
  '報道・展示等': 'Press / exhibition, etc.',
  学術解説等: 'Academic commentary, etc.',
  著書: 'Books',
  特許出願: 'Patent application',
  受賞等: 'Awards, etc.',
};

// 表示用ラベル。ja はキーをそのまま、en は対応表（無ければキー）
export function displayLabel(lang: Lang, map: Record<string, string>, key: string): string {
  return lang === 'en' ? (map[key] ?? key) : key;
}

export const cohortLabel = (lang: Lang, n: number) => (lang === 'ja' ? `${n}期` : `Cohort ${n}`);
export const standardizationDescription = (lang: Lang, title: string) =>
  lang === 'ja' ? `${title}の概要と、当研究室の取り組みです。` : `An overview of ${title} and the lab's work on it.`;

// src/pages/[...lang]/ 配下のページ共通の getStaticPaths。ja は /、en は /en/ に出す。
// build に [slug] などの追加パスを返す関数を渡すと、言語ごとに展開する。
type PathItem<P> = { params?: Record<string, string>; props?: P };

export async function langPaths<P extends object = object>(build: (lang: Lang) => Promise<PathItem<P>[]> | PathItem<P>[] = () => [{}]) {
  const result = [];
  for (const lang of Object.keys(languages) as Lang[]) {
    for (const item of await build(lang)) {
      result.push({
        params: {
          ...item.params,
          lang: lang === defaultLang ? undefined : lang,
        },
        props: { ...item.props, lang } as P & { lang: Lang },
      });
    }
  }
  return result;
}
