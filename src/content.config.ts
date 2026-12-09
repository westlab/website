import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { file, glob } from "astro/loaders";
import { load } from "js-yaml";
import { RESEARCH_ICONS } from "./lib/research-icons";

// 分類2: 繰り返しの本文コンテンツ（研究トピック）。
// 1項目1ファイルを ja/ と en/ に分けて置く。id は "ja/network" のような
// 相対パスになるので、ページ側で言語プレフィックスを外して対訳ペアを突き合わせる。
const research = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/research" }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    // アイコンの種類を表すキーのみ。実際のSVGはコンポーネント側（src/components/icons/）で解決する。
    icon: z.enum(RESEARCH_ICONS),
    // 研究内容ページのカードに出す1〜2文の要約（本文とは別）
    summary: z.string(),
    // 詳細ページの meta description。未指定なら summary を使う。summary だけでは意味が通じないときに書く
    description: z.string().optional(),
  }),
});

// 分類3: 単発ページの本文（Homepageのメッセージ、入室・見学、Researchページの導入文など）。
const pagesContent = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    // Homepage のメッセージ用（署名と写真）
    author: z.string().optional(),
    photo: z.string().optional(),
  }),
});

// 分類1: 構造化データ（表形式・短い項目の繰り返し）。1コレクション1 YAMLファイル。
// 翻訳が必要な短いフィールドは _ja/_en を同一レコード内に持つ（stack-decision.md の方針）。

// YAML を読み、各項目に「ファイルの中での位置」を seq として付ける。
// file loader は id の文字列順で返すため（-10 が -2 より前に来る）、表示順は seq で決める（src/lib/content.ts）。
// 学生は並べたい位置に書くだけでよく、番号を振り直す必要がない。
const yamlInFileOrder = (path: string) =>
  file(path, {
    parser: (text) =>
      (load(text) as Record<string, unknown>[]).map((item, seq) => ({ ...item, seq })),
  });
const seq = z.number();

// 全ページの Page Title（Hero）画像の対応表。Nav Card を持つページは Homepage の Nav Card と画像・タイトルを共有する。
// Nav Card を持たないページ（卒業生・動画・研究トピック）は `nav: false` を付け、id と image だけ書く。
// 研究トピックの id は "research/<ファイル名>"（例: research/network）。
const navPage = z.object({
  id: z.string(),
  nav: z.literal(true).default(true),
  seq,
  title_ja: z.string(),
  title_en: z.string(),
  image: z.string(),
  href: z.string(),
  // Homepage の Nav Section に出す1行説明
  description_ja: z.string(),
  description_en: z.string(),
  // 検索結果・SNS共有用の説明。Nav Card 用の1行では短すぎるページだけ指定する。未指定なら description を使う
  meta_description_ja: z.string().optional(),
  meta_description_en: z.string().optional(),
});
const imageOnlyPage = z.object({
  id: z.string(),
  nav: z.literal(false),
  seq,
  image: z.string(),
});
const pages = defineCollection({
  loader: yamlInFileOrder("./src/data/pages.yaml"),
  schema: z.union([navPage, imageOnlyPage]),
});

const pageDescription = z.object({ ja: z.string(), en: z.string() });

// フッターの所在地・連絡先（1レコードのみ）。
const site = defineCollection({
  loader: file("./src/data/site.yaml"),
  schema: z.object({
    id: z.string(),
    name_ja: z.string(),
    name_en: z.string(),
    title_ja: z.string(),
    title_en: z.string(),
    columns: z.array(
      z.array(
        z.object({
          label_ja: z.string(),
          label_en: z.string(),
          lines_ja: z.array(z.string()).optional(),
          lines_en: z.array(z.string()).optional(),
          links: z
            .array(
              z.object({
                label_ja: z.string(),
                label_en: z.string(),
                url: z.string(),
              }),
            )
            .optional(),
        }),
      ),
    ),
    // トップページの meta description
    description_ja: z.string(),
    description_en: z.string(),
    // Nav Card を持たない独立ページの meta description
    page_descriptions: z.object({
      alumni: pageDescription,
      videos: pageDescription,
      search: pageDescription,
    }),
    copyright: z.string(),
  }),
});

const members = defineCollection({
  loader: file("./src/data/members.yaml"),
  schema: z.object({
    id: z.string(),
    // 区分。書ける値と並び順は src/data/allowed-values.json（範囲外は npm run check:data で警告。ビルドは止めない）
    grade: z.string(),
    names: z.array(
      z.object({
        name_ja: z.string(),
        name_en: z.string(),
        // 学年。同じ値が続く範囲を1行にまとめて表示する。書ける値は src/data/allowed-values.json（範囲外は警告のみ）
        year: z.string().optional(),
      }),
    ),
  }),
});

const alumni = defineCollection({
  loader: file("./src/data/alumni.yaml"),
  schema: z.object({
    id: z.string(),
    cohort: z.number(),
    names: z.array(
      z.object({
        name_ja: z.string(),
        name_en: z.string(),
      }),
    ),
  }),
});

const publications = defineCollection({
  loader: yamlInFileOrder("./src/data/publications.yaml"),
  schema: z.object({
    id: z.string(),
    seq,
    year: z.number(),
    // Figmaの分類（論文誌／国際会議・査読付収録論文／国内研究会・収録論文・口頭発表等／
    // 講演等／報道・展示等／学術解説等／著書／特許出願／受賞等）に合わせる。
    // 書ける値と並び順は src/data/allowed-values.json（範囲外は npm run check:data で警告。ビルドは止めない）
    category: z.string(),
    // 著者・タイトル・掲載誌などは論文ごとに書式が異なるため分割せず、
    // 出典サイトの表記をそのまま1本の文字列で保持する（Figmaの Entry コンポーネントも citation 単一テキスト）。
    citation: z.string(),
  }),
});

// Linksページ用。カテゴリごとにリンクの配列を持つ。
const links = defineCollection({
  loader: yamlInFileOrder("./src/data/links.yaml"),
  schema: z.object({
    id: z.string(),
    category_ja: z.string(),
    category_en: z.string(),
    seq,
    items: z.array(
      z.object({
        label: z.string(),
        // 英語ページ用の表示名。無ければ label を使う
        label_en: z.string().optional(),
        // url が無い項目はリンクなしのテキストとして表示する
        url: z.string().optional(),
      }),
    ),
  }),
});

const videos = defineCollection({
  loader: yamlInFileOrder("./src/data/videos.yaml"),
  schema: z.object({
    id: z.string(),
    seq,
    title_ja: z.string(),
    title_en: z.string(),
    // サムネイル下の1行説明
    description_ja: z.string(),
    description_en: z.string(),
    url: z.string(),
  }),
});

// 研究内容ページ「過去の研究」の開閉リスト。
const pastResearch = defineCollection({
  loader: yamlInFileOrder("./src/data/past-research.yaml"),
  schema: z.object({
    id: z.string(),
    seq,
    title_ja: z.string(),
    body_ja: z.string(),
    // 英語ページ用。無ければ日本語を表示する
    title_en: z.string().optional(),
    body_en: z.string().optional(),
  }),
});

export const collections = {
  research,
  pagesContent,
  pages,
  site,
  members,
  alumni,
  publications,
  videos,
  links,
  pastResearch,
};
