---
layout: page
title: Projects
permalink: /projects/
description: Research in cancer biology, immunology and genomics, and work in consulting, medical devices, materials and aerospace.
nav: true
nav_order: 2
---

{% assign sorted_projects = site.projects | sort: "importance" %}

## Ph.D. research

<ul class="project-list">
  {% for project in sorted_projects %}
    <li>
      <p class="project-status">{{ project.status }}</p>
      <h3><a href="{{ project.url | relative_url }}">{{ project.title }}</a></h3>
      <p>{{ project.description }}</p>
      <p class="project-status">{{ project.overview.Fields }}</p>
    </li>
  {% endfor %}
</ul>

## Consulting, medical and engineering projects

<ul class="project-list">
  {% for w in site.data.other_work %}
    <li>
      <p class="project-status">{{ w.field }} · {{ w.where }}</p>
      <h3>{{ w.title }}</h3>
      <p>{{ w.text }}</p>
    </li>
  {% endfor %}
</ul>
