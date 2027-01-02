# ZenByte

ZenByte 是一座记录学习、实践与修行的数字花园。首页是 `index.md`，全部笔记在 `docs/index.md`，中英文网站介绍在 `about.md`，联系方式在全站页脚。

每个栏目保留一份 `index.md`。加入第一篇笔记后，下次构建会自动发布该栏目并更新导航、搜索和站点地图。空栏目不会发布。

界面默认使用英文和深色主题。点击顶栏的「中文」或「English」可切换语言，在页脚或文章工具栏可切换深浅色。当前浏览器会记住选择。文章标题、摘要、标签、正文和分享链接保持原样。界面文案在 [interface.ts](.vitepress/theme/interface.ts) 中维护，新增栏目或主题时请同时添加英文名称。

| 栏目 | 存放位置 | 写作建议 |
| --- | --- | --- |
| 日常念诵 | `docs/mantra/` | 记录功课次第、经咒诵读和专修。用 `order` 标记顺序。 |
| 项目实践 | `docs/projects/` | 用[项目复盘模板](templates/project.md)记录项目中的实际取舍、AI 的参与、验证和失败经验。 |
| 道家知识 | `docs/tao/` | 用[道家笔记模板](templates/tao.md)整理如《金光咒》这样的主题，区分原文、出处、不同说法和个人体会。 |

## 写一篇手记

1. 将[通用笔记模板](templates/note.md)或上面的专用模板复制到本地的 `private/` 里，填好日期、标题、描述和标签。
2. 发布前核对事实、日期、引用和隐私。将整理好的 Markdown 放进 `docs/` 对应栏目，保留一个一级标题。根目录的 `private/` 已排除在 Git 和站点构建之外。放进 `docs/` 的文章会公开，包括萌芽阶段的文章。
3. 保持文件名和目录稳定，避免破坏分享网址、评论和阅读进度。新认识写在原文后，注明日期，在 `updates` 里写一句变更摘要。首页的「最近更新」按最新补记或原始日期排序。

| 可选字段 | 用法 |
| --- | --- |
| `topic` | 默认按栏目和标签归类。可选 `daily` 日常功课、`recitation` 经咒诵读、`special` 专修、`engineering` 技术复盘或 `tao` 道家知识。 |
| `stage` | `seed` 萌芽、`growing` 生长、`evergreen` 成熟。默认生长，只有作者复核后才标为成熟。 |
| `related` | 填站内文章路径列表，如 `['/docs/mantra/2.2-xin-jing-hui-zhe']`。正文里的站内 Markdown 链接也会自动生成反向链接。 |
| `updates` | 填由 `date` 和 `note` 组成的列表，格式见模板。内容会呈现在文末的「成长记录」中。 |

[花园编排](.vitepress/garden.ts) 维护主题归类及延伸阅读顺序。正文与元数据里的明确关联、人工编排的延伸阅读和同标签推荐分别呈现。直接修改文章的 `topic` 或 `stage` 会覆盖默认编排。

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

`pnpm test` runs Vue type checks, creates `.vitepress/dist`, then verifies the generated links, section indexes, sidebar order, metadata and media. The browser suite serves that build on localhost, blocks third-party requests, and exercises search, filters, language switching, reading position, the counter and mobile navigation.

## Writing a note

Add a Markdown file under one of the folders listed in `.vitepress/sections.ts`. Use a stable filename because URLs identify both Giscus discussions and local reading data. The section is derived from the folder. Place a single top-level heading after the frontmatter.

```md
---
date: '2024-10-25'
lang: zh-CN
tags: ["日常功课"]
description: "念诵次第与个人体会。"
---

# 念诵手记
```

- Set the date to the publication date. Existing notes use the first available Git author date, following file renames.
- Use `en-US`, `zh-CN` or `zh-Hant` for the main language. Add a numeric `order` for a Mantra entry to keep the practice sequence intact.
- A single VitePress content loader builds the archive, section lists, reading directories and backlinks. Index pages are excluded from the article list. Full-text search runs locally in the browser.
- Keep media next to its article in `img/`. Prefer WebP with intrinsic width and height and `loading="lazy"`. Audio players use controls and `preload="none"`. Keep article media below 10 MiB. Original PNGs remain available for editing and are excluded from the built site unless linked.
- Recent visits, reading percentages, font size and the counter use local storage for the current browser profile and origin. Choose **继续阅读** on a partially read note to restore progress. Arrow keys, brackets and numeric keypad plus/minus operate the counter.

## Publishing

Pull requests to main run checks on Ubuntu and Windows. A push to main or a manual run on main publishes the checked Ubuntu artifact to GitHub Pages after both platforms pass. Configure the Pages source as GitHub Actions and keep the custom domain set to `zenbyte.biz`.

Giscus keeps the existing repository, category and pathname mapping. Analytics loads only on the production hostname. External comments and audio require their respective services.
