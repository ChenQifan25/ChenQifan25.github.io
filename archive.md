---
layout: default
title: 文章归档
permalink: /archive/
description: 所有学习笔记与心得体会的完整归档。
---
<div class="page-header">
  <h1>🗂️ 文章归档</h1>
  <p class="page-desc">{{ page.description }}</p>
</div>

{% assign all = site.notes | concat: site.reflections | sort: "date" | reverse %}

{% assign all_tags = "" | split: "," %}
{% for item in all %}
  {% if item.tags %}
    {% assign all_tags = all_tags | concat: item.tags %}
  {% endif %}
{% endfor %}
{% assign unique_tags = all_tags | uniq %}

{% if unique_tags.size > 0 %}
<section class="section">
  <h2 class="section-title">按标签浏览</h2>
  <p>
    {% for tag in unique_tags %}
      <a class="tag" href="#{{ tag }}" style="margin: 4px 6px 4px 0;">#{{ tag }}</a>
    {% endfor %}
  </p>
</section>
{% endif %}

<section class="section">
  <h2 class="section-title">全部文章（{{ all.size }}）</h2>
  <div class="card-grid">
    {% for item in all %}
      <a class="post-card reveal" href="{{ item.url | relative_url }}">
        <div class="card-meta">{{ item.date | date: "%Y-%m-%d" }}
          {% if item.collection == "notes" %} · 📚 笔记{% else %} · 💭 心得{% endif %}
        </div>
        <div class="card-title">{{ item.title }}</div>
        <div class="card-excerpt">{{ item.excerpt | strip_html | truncate: 90 }}</div>
        {% if item.tags %}
          <div class="card-tags">
            {% for tag in item.tags %}<span class="tag">{{ tag }}</span>{% endfor %}
          </div>
        {% endif %}
      </a>
    {% else %}
      <p style="color: var(--color-text-muted);">还没有任何文章。</p>
    {% endfor %}
  </div>
</section>
