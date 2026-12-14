# 我的个人网站

一个基于 **Jekyll + GitHub Pages** 的个人网站，用于存放学习笔记、心得体会和个人经历，兼具**求职展示**功能。

## ✨ 功能特点

- 📚 **学习笔记** — 技术知识整理，按标签分类
- 💭 **心得体会** — 随笔与思考
- 🗺️ **个人经历** — 求职用的时间线简历
- 👤 **关于我** — 自我介绍、技能条、联系方式
- 🗂️ **文章归档** — 按标签和日期归档
- 📱 **响应式设计** — 手机 / 平板 / 电脑自适应
- 🎬 **平滑动画** — 滚动显现、技能条填充

## 🚀 快速开始（本地预览）

### 1. 安装依赖
需要先安装 [Ruby](https://rubyinstaller.org/)（推荐 3.x 版本）和 [Git](https://git-scm.com/)。

### 2. 安装 Jekyll
```bash
gem install jekyll bundler
bundle install
```

### 3. 本地预览
```bash
bundle exec jekyll serve
```
浏览器打开 `http://127.0.0.1:4000` 即可预览。

## 📤 部署到 GitHub Pages（超详细教程）

> 前提：你已有 **GitHub 账号**。没有的话先去 [github.com](https://github.com) 免费注册。

### 方式 A：使用 GitHub Pages 自动构建（推荐）

**第 1 步：创建 GitHub 仓库**
1. 登录 GitHub，点右上角 **"+ " → New repository**
2. 仓库名填 **`<你的用户名>.github.io`**（**非常重要**，必须是你自己的 GitHub 用户名，例如你的用户名是 `zhangsan`，仓库名就是 `zhangsan.github.io`）
   - 这样你的网站地址就是 `https://zhangsan.github.io`，永久免费
3. 选择 **Public**（公开），点 **Create repository**

**第 2 步：把项目代码推送到 GitHub**
```bash
# 在项目根目录执行
git init
git add .
git commit -m "初始化个人网站"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<你的用户名>.github.io.git
git push -u origin main
```

**第 3 步：开启 GitHub Pages**
1. 打开仓库页面 → **Settings** → **Pages**
2. 在 **Build and deployment** 下：
   - Source 选择 **Deploy from a branch**
   - Branch 选 **main**，目录选 **/ (root)**
   - 点 **Save**
3. 等待 1-3 分钟，GitHub 会**自动识别 Jekyll 并构建**
4. 访问 `https://<你的用户名>.github.io` 就能看到网站了！

> 💡 **无需手动安装 Ruby**！GitHub 会在云端自动运行 Jekyll，你的仓库里只需要有 `_config.yml` 和相关文件即可。

### 方式 B：使用 Actions 构建（可选，进阶）

如果你想用最新的 Jekyll 4 或自定义插件，可以创建 `.github/workflows/jekyll.yml` 使用 GitHub Actions 构建。本项目默认用方式 A 即可，无需此步骤。

## 📝 如何发布新文章

### 发布一篇学习笔记
在根目录 `_notes/` 文件夹下新建一个 `.md` 文件，文件名建议格式 `YYYY-MM-DD-标题.md`，内容如下：
```markdown
---
layout: post
title: "笔记标题"
date: 2026-01-15
tags: [标签1, 标签2]
excerpt: "列表页显示的摘要"
---
这里是正文，支持 Markdown 语法。
```

### 发布一篇心得体会
同上，在 `_reflections/` 文件夹下新建 `.md` 文件即可。

发布后：
```bash
git add .
git commit -m "新增文章"
git push
```
稍等片刻，GitHub 自动构建后新文章就会上线。

### ⚠️ 写表格时需要注意（kramdown）

本站由 **Jekyll + kramdown** 渲染 Markdown（`_config.yml` 中的 `markdown: kramdown`），而 VS Code 预览用的是 markdown-it/GFM，两者对表格的要求不一样：

**表格前后都必须各留一个空行**，否则 kramdown 会把整张表当成普通段落，页面上只会显示一堆 `|` 符号。

正确写法：

    ### 表头

    | 列1 | 列2 |
    |-----|-----|
    | a   | b   |

    （这里留空行，再写下一段文字）

kramdown 表格的其他限制：

- 表格每一行都必须包含至少一个未转义的 `|`，正文里想显示 `|` 要写成 `\|`（行内代码/代码块中的 `|` 不受影响）
- 一行就是一个表格行，单元格内不能换行
- 表格行的缩进不能超过 3 个空格

## 🎨 个性化定制

### 修改基本信息
打开根目录 **`_config.yml`**，修改以下字段：
- `title` — 网站标题
- `author.name` — 你的名字
- `author.title` — 你的职位/求职意向
- `author.email` / `author.github` — 联系方式
- `url` — 替换为你的网站地址

### 更换头像
把头像图片放到 `assets/images/` 目录（需自行创建），然后在 `_config.yml` 中设置：
```yaml
author:
  avatar: "/assets/images/avatar.jpg"
```

### 修改个人经历
编辑根目录 **`experience.md`** 文件中的时间线内容。

### 修改配色
打开 `assets/css/main.css`，修改 `:root` 中的 `--color-primary`（主色）即可一键换主题色。

## 📁 目录结构

```
.
├── _layouts/          # 页面模板
│   ├── default.html   # 主布局
│   ├── post.html      # 文章详情布局
├── _includes/         # 公共组件（导航、页脚）
├── _notes/            # 学习笔记文章
├── _reflections/      # 心得体会文章
├── assets/            # 静态资源
│   ├── css/main.css   # 全局样式
│   └── js/main.js     # 交互脚本
├── index.md           # 首页
├── notes.md           # 学习笔记列表
├── reflections.md     # 心得体会列表
├── experience.md      # 个人经历时间线
├── about.md           # 关于我
├── archive.md         # 文章归档
└── _config.yml        # 站点配置
```

## 📄 许可

本项目基于 GitHub Pages 免费托管，代码可自由使用和修改。
