---
layout: default
title: 学习笔记
permalink: /notes/
description: 我的技术知识与学习笔记整理，按主题分类。
---
<div class="page-header">
  <h1>📚 学习笔记</h1>
  <p class="page-desc">{{ page.description }}</p>
</div>

<div class="card-grid">
  {% assign notes = site.notes | sort: "date" | reverse %}
  {% for note in notes %}
    <a class="post-card reveal" href="{{ note.url | relative_url }}">
      <div class="card-meta">{{ note.date | date: "%Y-%m-%d" }}</div>
      <div class="card-title">{{ note.title }}</div>
      <div class="card-excerpt">{{ note.excerpt | strip_html | truncate: 100 }}</div>
      {% if note.tags %}
        <div class="card-tags">
          {% for tag in note.tags %}<span class="tag">{{ tag }}</span>{% endfor %}
        </div>
      {% endif %}
    </a>
  {% else %}
    <p style="color: var(--color-text-muted);">
      这里还没有笔记。<br>
      在项目根目录 <code>_notes/</code> 文件夹下新建一个 <code>.md</code> 文件即可发布笔记。
    </p>
  {% endfor %}
</div>
