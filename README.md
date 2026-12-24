# sujichang.blog — 速机场知识库（纯 HTML + 原生 CSS 版）

面向普通读者的「机场节点知识库」，围绕核心主题**首选机场推荐**整理基础百科、线路架构、场景选型、排行口径、实测测评、使用教程与博客文章。

## 架构原则（零构建、秒开、本地双击可用）

- **纯 HTML + 原生 CSS**：无任何构建器、无 `node_modules`、无外部 JS 框架或组件库，页面秒开。
- **严格相对路径**：全站所有 CSS、JS、图片、表单与站内链接均采用标准相对路径（如 `css/style.css`、`../css/style.css`、`wiki/index.html`、`../index.html`），**严禁任何以 `/` 开头的根绝对路径**。
- **`file://` 本地直开与 HTTPS 上线双兼容**：
  - 直接双击根目录 `index.html` 即可在浏览器离线完整浏览全部栏目、详情页与站内搜索（搜索索引内嵌于 `js/search-data.js`，不触发 `file://` 下的 CORS 限制）。
  - 直接将整个文件夹上传至任意静态托管平台即可上线到 `https://sujichang.blog`。

## 栏目与页面路径对照

| 栏目 / 页面 | 相对路径 | 说明 |
| --- | --- | --- |
| 首页 | `index.html` | 网站定位、快速搜索、六大栏目卡片、精选条目、近期更新、常见问题 |
| 知识库与百科条目 | `wiki/index.html`、`wiki/*.html` | 基础概念、线路架构、传输协议百科 |
| 机场推荐 | `recommend/index.html`、`recommend/*.html` | 场景对照表与「首选机场推荐」选型指南 |
| 机场排行 | `ranking/index.html`、`ranking/*.html` | 公开四维权重表与阶段性排行口径 |
| 机场测评 | `reviews/index.html`、`reviews/*.html` | 测试环境、优缺点模块与结构化指标表 |
| 使用教程 | `tutorials/index.html`、`tutorials/*.html` | 多平台客户端订阅导入、规则分流与排障 |
| 博客文章（含分页） | `blog/index.html`、`blog/page-2.html`、`blog/*.html` | 避坑辨析、主备容灾与站点动态 |
| 分类归档 | `categories/index.html`、`categories/*.html` | 五大主题分类归档页 |
| 站内搜索 | `search.html`（配合 `js/search-data.js`） | 离线 `file://` 与线上均可用 |
| 关于 / 联系 / 隐私 / 404 | `about.html`、`contact.html`、`privacy.html`、`404.html` | 辅助说明与错误兜底页面 |
| 模板目录 | `templates/wiki-template.html`、`article-template.html`、`review-template.html` | 直接复制即可新建条目 |
| SEO 文件 | `sitemap.xml`、`robots.txt` | 搜索引擎站点地图与抓取规则 |

## 新增条目与维护流程

1. 从 `templates/` 复制对应 HTML 模板到目标栏目文件夹（如 `wiki/`、`reviews/`、`blog/`）。
2. 修改 `<title>`、`<meta name="description">`、`<link rel="canonical">`、正文、更新时间与核验时间。
3. 在对应栏目列表页（如 `wiki/index.html`）、`js/search-data.js` 与 `sitemap.xml` 中追加一条记录即可。

## 部署到 `sujichang.blog`

由于无需任何构建步骤，直接部署整个站点目录即可：

- **Cloudflare Pages / Vercel / Netlify**：连接仓库或直接拖拽文件夹上传，**Build command 留空**，**Output directory 设为 `.`（根目录）**，绑定自定义域名 `sujichang.blog`。
- **Nginx 静态服务器**：将整个目录上传至 `/var/www/sujichang.blog`，配置 HTTPS 与 `error_page 404 /404.html;` 即可。
