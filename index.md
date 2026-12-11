---
layout: default
title: 首页
permalink: /
---
<section class="hero">
  {% if site.author.avatar %}
    <img class="hero-avatar" src="{{ site.author.avatar | relative_url }}" alt="头像">
  {% endif %}
  <h1>{{ site.author.name | default: "你好，我是" }}<span class="highlight"> {{ site.author.title | default: "一名学习者" }}</span></h1>
  <p class="subtitle">{{ site.author.location | default: "" }}</p>
  <p class="intro">
    {{ site.description }}
  </p>
  <div class="hero-buttons">
    <a class="btn btn-primary" href="{{ site.baseurl }}/about/">关于我</a>
    <a class="btn btn-outline" href="{{ site.baseurl }}/notes/">学习笔记</a>
    <a class="btn btn-outline" href="{{ site.baseurl }}/experience/">个人经历</a>
  </div>
</section>

<section class="section">
  <h2 class="section-title">最新学习笔记 <a class="more" href="{{ site.baseurl }}/notes/">查看更多 →</a></h2>
  <div class="card-grid">
    {% assign notes = site.notes | sort: "date" | reverse %}
    {% for note in notes limit: 3 %}
      <a class="post-card reveal" href="{{ note.url | relative_url }}">
        <div class="card-meta">{{ note.date | date: "%Y-%m-%d" }}</div>
        <div class="card-title">{{ note.title }}</div>
        <div class="card-excerpt">{{ note.excerpt | strip_html | truncate: 80 }}</div>
        {% if note.tags %}
          <div class="card-tags">
            {% for tag in note.tags %}<span class="tag">{{ tag }}</span>{% endfor %}
          </div>
        {% endif %}
      </a>
    {% else %}
      <p style="color: var(--color-text-muted);">还没有笔记，添加第一篇吧。</p>
    {% endfor %}
  </div>
</section>

<section class="section">
  <h2 class="section-title">最新心得体会 <a class="more" href="{{ site.baseurl }}/reflections/">查看更多 →</a></h2>
  <div class="card-grid">
    {% assign reflections = site.reflections | sort: "date" | reverse %}
    {% for item in reflections limit: 3 %}
      <a class="post-card reveal" href="{{ item.url | relative_url }}">
        <div class="card-meta">{{ item.date | date: "%Y-%m-%d" }}</div>
        <div class="card-title">{{ item.title }}</div>
        <div class="card-excerpt">{{ item.excerpt | strip_html | truncate: 80 }}</div>
        {% if item.tags %}
          <div class="card-tags">
            {% for tag in item.tags %}<span class="tag">{{ tag }}</span>{% endfor %}
          </div>
        {% endif %}
      </a>
    {% else %}
      <p style="color: var(--color-text-muted);">还没有心得，来写一篇吧。</p>
    {% endfor %}
  </div>
</section>
