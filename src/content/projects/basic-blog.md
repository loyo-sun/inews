---
draft: false
authors:
  - Daniel Adrian
featured: none
title: Basic Blog 博客主题
description: 了解 iNews 如何使用 Astro、Markdown 和 GitHub Pages 发布文章与项目。
pubDate: 2025-08-02T07:46:00.000Z
license: mit
series: 网站建设
tags: ["Astro","Tailwind CSS","静态网站"]
image:
  src: https://res.cloudinary.com/dellp9a4z/image/upload/v1776091800/basic-blog_ouz5xk.jpg
  alt: Basic Blog 深色模式首页，三篇精选文章配有手绘插图。
ogImage:
  src: https://res.cloudinary.com/dellp9a4z/image/upload/v1776091800/basic-blog_ouz5xk.jpg
---

iNews 使用 Daniel Adrian 设计的 [Basic Blog](https://github.com/ziazarenda/basic-blog) 主题。它用 Astro 生成静态页面，用 Tailwind CSS 管理排版和配色。

## 阅读与搜索

首页展示精选内容、最新文章和项目。在文章页，点击目录按钮可以快速跳转到小节。右上角的主题按钮可以切换深色和浅色模式。

在[站内搜索](/inews/search/)输入关键词，可以按系列筛选文章。也可以把 [RSS 订阅地址](/inews/rss.xml) 添加到阅读器。

## 内容管理

文章和项目分别存放在 `src/content/blog/` 和 `src/content/projects/`。每份 Markdown 文件开头记录标题、摘要、作者、日期、封面和许可协议。将 `draft` 设为 `true` 可以暂时隐藏草稿。

## 构建与发布

[本站源码](https://github.com/loyo-sun/inews)保存在 GitHub。主分支更新后，GitHub Actions 会构建页面和搜索索引，再发布到 GitHub Pages。

中文版保留了原主题的响应式布局、字体与插图，调整了导航、日期格式和搜索界面。
