# ZenByte

ZenByte 是一座用 VitePress 构建的数字花园。首页是 `index.md`，全部笔记在 `docs/index.md`，收藏在 `saved.md`，网站介绍和联系方式在 `about.md`。界面使用中文，笔记保留各自的语言。

## 写一篇手记

1. 将 [笔记模板](templates/note.md) 复制到本地的 `private/` 里，先写下遇到的具体问题、做过的选择、结果和仍然存疑的地方。可以删掉不适用的小节。原始资料与个人判断分开写，标明来源。
2. 发布前核对事实、日期、引用和隐私。将整理好的 Markdown 放进 `docs/` 对应栏目，保留一个一级标题。根目录的 `private/` 已排除在 Git 和站点构建之外。放进 `docs/` 的文章会公开，包括萌芽阶段的文章。
3. 保持文件名和目录稳定，避免破坏分享网址、评论、收藏和阅读进度。新认识写在原文后，注明日期，在 `updates` 里写一句变更摘要。首页的「最近更新」按最新补记或原始日期排序。

| 可选字段 | 用法 |
| --- | --- |
| `topic` | 选一个主题，`thoughts` 思考、`engineering` 工程、`experiments` 实验、`practice` 修行、`sports` 运动、`journal` 见闻。留空时按栏目和既有编排归类。 |
| `stage` | `seed` 萌芽、`growing` 生长、`evergreen` 成熟。默认生长，只有作者复核后才标为成熟。 |
| `related` | 填站内文章路径列表，如 `['/docs/notes/python/benchmark']`。正文里的站内 Markdown 链接也会自动生成反向链接。 |
| `updates` | 填由 `date` 和 `note` 组成的列表，格式见模板。内容会呈现在文末的「成长记录」中。 |

[花园编排](.vitepress/garden.ts) 维护精选笔记、旧文主题例外、萌芽清单及延伸阅读顺序。正文与元数据里的明确关联、人工编排的延伸阅读和同标签推荐分别呈现。直接修改文章的 `topic` 或 `stage` 会覆盖默认编排。

## Development

Use Node.js 24 and pnpm 12.18.0 as specified in `.node-version` and `package.json`. Run commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

To run the deployment checks locally, use the following commands. Browser tests use Google Chrome in headless mode. If Chrome isn't installed, install it with `pnpm exec playwright install chrome`.

```sh
pnpm test
pnpm test:e2e
pnpm preview
```

`pnpm test` runs Vue type checks, creates `.vitepress/dist`, then verifies the generated links, section indexes, sidebar order, metadata and media. The browser suite serves that build on localhost, blocks third-party requests, and exercises search, filters, saved notes, reading position, the counter and mobile navigation.

## Writing a note

Add a Markdown file under one of the folders listed in `.vitepress/sections.ts`. Use a stable filename because URLs identify both Giscus discussions and local reading data. The section is derived from the folder. Place a single top-level heading after the frontmatter.

```md
---
date: '2024-04-02'
lang: en-US
tags: ["Python", "Files"]
description: "Read and write a text file with a context manager."
---

# Working with text files
```

- Set the date to the publication date. Existing notes use the first available Git author date, following file renames.
- Use `en-US`, `zh-CN` or `zh-Hant` for the main language. Add a numeric `order` for a Mantra entry to keep the practice sequence intact.
- A single VitePress content loader builds the archive, section lists, reading directories and backlinks. Index pages are excluded from the article list. Full-text search runs locally in the browser.
- Keep media next to its article in `img/`. Prefer WebP with intrinsic width and height and `loading="lazy"`. For demonstrations use a muted MP4 with controls, a WebP poster and `preload="none"`. Keep article media below 10 MiB. Original PNGs and GIFs remain available for editing and are excluded from the built site unless linked.
- Bookmarks, recent visits, reading percentages, font size and the counter use local storage for the current browser profile and origin. Choose **继续阅读** on a partially read note to restore progress. Arrow keys, brackets and numeric keypad plus/minus operate the counter.

## Publishing

Pull requests to main run checks on Ubuntu and Windows. A push to main or a manual run on main publishes the checked Ubuntu artifact to GitHub Pages after both platforms pass. Configure the Pages source as GitHub Actions and keep the custom domain set to `zenbyte.biz`.

Giscus keeps the existing repository, category and pathname mapping. Analytics loads only on the production hostname. External comments, audio and video embeds require their respective services.
