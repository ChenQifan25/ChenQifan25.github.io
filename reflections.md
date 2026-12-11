---
layout: default
title: 心得体会
permalink: /reflections/
description: 我的随笔、感悟与对学习、工作和生活的思考。
---
<div class="page-header">
  <h1>💭 心得体会</h1>
  <p class="page-desc">{{ page.description }}</p>
</div>

<div class="card-grid">
  {% assign reflections = site.reflections | sort: "date" | reverse %}
  {% for item in reflections %}
    <a class="post-card reveal" href="{{ item.url | relative_url }}">
      <div class="card-meta">{{ item.date | date: "%Y-%m-%d" }}</div>
      <div class="card-title">{{ item.title }}</div>
      <div class="card-excerpt">{{ item.excerpt | strip_html | truncate: 100 }}</div>
      {% if item.tags %}
        <div class="card-tags">
          {% for tag in item.tags %}<span class="tag">{{ tag }}</span>{% endfor %}
        </div>
      {% endif %}
    </a>
  {% else %}
    <p style="color: var(--color-text-muted);">
      这里还没有心得。<br>
      在项目根目录 <code>_reflections/</code> 文件夹下新建一个 <code>.md</code> 文件即可发布。
    </p>
  {% endfor %}
</div>
