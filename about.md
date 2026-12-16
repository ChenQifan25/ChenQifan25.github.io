---
layout: default
title: 关于我
permalink: /about/
description: 我的自我介绍、技能与联系方式。
---
<div class="page-header">
  <h1>👤 关于我</h1>
</div>

<section class="about-card reveal visible">
  {% if site.author.avatar %}
    <img class="about-avatar" src="{{ site.author.avatar | relative_url }}" alt="头像">
  {% endif %}
  <div class="about-info">
    <h2>{{ site.author.name }}</h2>
    <div class="about-role">{{ site.author.title }}</div>
    <p class="about-desc">
      这是一段自我介绍。可以写你的学习/工作方向、擅长的领域、性格特点、求职意向等。
      记得替换成你自己的内容。
    </p>
    <ul class="contact-list">
      {% if site.author.location %}<li><strong>所在地</strong>{{ site.author.location }}</li>{% endif %}
      {% if site.author.email %}<li><strong>邮箱</strong><a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a></li>{% endif %}
      {% if site.author.github %}<li><strong>GitHub</strong><a href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener">@{{ site.author.github }}</a></li>{% endif %}
      {% if site.author.linkedin %}<li><strong>LinkedIn</strong><a href="{{ site.author.linkedin }}" target="_blank" rel="noopener">Profile</a></li>{% endif %}
      {% if site.author.wechat %}<li><strong>微信</strong>{{ site.author.wechat }}</li>{% endif %}
    </ul>
  </div>
</section>

<section class="section">
  <h2 class="section-title">技能专长</h2>
  <div class="about-card">
    <div style="width:100%;">
      <div class="skill-group">
        <h3>编程 / 技术</h3>
        <div class="skill-row">
          <span class="skill-name">技能一</span>
          <div class="skill-track"><div class="skill-fill" data-width="85"></div></div>
          <span class="skill-pct">85%</span>
        </div>
        <div class="skill-row">
          <span class="skill-name">技能二</span>
          <div class="skill-track"><div class="skill-fill" data-width="75"></div></div>
          <span class="skill-pct">75%</span>
        </div>
        <div class="skill-row">
          <span class="skill-name">技能三</span>
          <div class="skill-track"><div class="skill-fill" data-width="60"></div></div>
          <span class="skill-pct">60%</span>
        </div>
      </div>
      <div class="skill-group">
        <h3>其他能力</h3>
        <div class="skill-row">
          <span class="skill-name">能力一</span>
          <div class="skill-track"><div class="skill-fill" data-width="90"></div></div>
          <span class="skill-pct">90%</span>
        </div>
        <div class="skill-row">
          <span class="skill-name">能力二</span>
          <div class="skill-track"><div class="skill-fill" data-width="70"></div></div>
          <span class="skill-pct">70%</span>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <h2 class="section-title">专利展示</h2>
  <div class="about-card">
    <div style="width:100%;">
      <div class="skill-group">
        <h3>发明专利</h3>

        <div class="patent-item">
          <div class="patent-head">
            <span class="patent-name">专利名称一</span>
            <span class="patent-status">已授权</span>
          </div>
          <p class="patent-desc">
            专利概述：简要说明该专利解决的技术问题、核心方法或创新点，以及应用场景。
          </p>
          <div class="patent-meta">
            <span>专利号：CNXXXXXXXXX</span>
            <span>申请日：2024-XX-XX</span>
            <a href="https://patents.google.com/" target="_blank" rel="noopener">查看专利</a>
          </div>
        </div>

        <div class="patent-item">
          <div class="patent-head">
            <span class="patent-name">专利名称二</span>
            <span class="patent-status">实审中</span>
          </div>
          <p class="patent-desc">
            专利概述：简要说明该专利的技术方案、创新点与预期应用价值。
          </p>
          <div class="patent-meta">
            <span>申请号：CNXXXXXXXXX</span>
            <span>申请日：2025-XX-XX</span>
            <a href="#" target="_blank" rel="noopener">查看详情</a>
          </div>
        </div>
      </div>

      <div class="skill-group">
        <h3>实用新型 / 外观设计</h3>

        <div class="patent-item">
          <div class="patent-head">
            <span class="patent-name">专利名称三</span>
            <span class="patent-status">已授权</span>
          </div>
          <p class="patent-desc">
            专利概述：简要说明该专利的结构设计、实用改进或外观设计要点。
          </p>
          <div class="patent-meta">
            <span>专利号：CNXXXXXXXXX</span>
            <span>申请日：2023-XX-XX</span>
            <a href="#" target="_blank" rel="noopener">查看专利</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
