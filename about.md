---
layout: about
title: About ZenByte
description: Inner Space is a digital garden of notes on learning, projects and spiritual practice.
---

<script setup>
import { computed } from 'vue'
import { useUI } from './.vitepress/theme/interface'

const ui = useUI()
const english = computed(() => ui.value.lang === 'en')
</script>

<div v-if="english">

Inner Space is my digital garden on ZenByte. I keep notes here on what I learn from my projects and my spiritual practice.

[Daily recitations](/docs/mantra/) follow the order of my practice, from purification and taking refuge to the dedication of merit. You can also go straight to [sutras and mantras](/docs/?topic=recitation) or [focused practice](/docs/?topic=special).

</div>
<div v-else>

这里是 ZenByte 的「内在空间」，一座记录学习、实践与修行的数字花园。

[日常念诵](/docs/mantra/) 按功课顺序编排。从清净结界、皈依发心到圆满回向，可以依次翻阅，也可以直接查找[经咒](/docs/?topic=recitation)或[专修](/docs/?topic=special)。

</div>

<h2 id="计数与续读" tabindex="-1"><span v-if="english">Counting and reading progress</span> <span v-else>计数与续读</span><a class="header-anchor" href="#计数与续读" :aria-label="english ? 'Link to counting and reading progress' : '链接到计数与续读'">&#8203;</a></h2>

<div v-if="english">

Use the [practice counter](/docs/mantra/0-counter) with the on-screen buttons or your keyboard. Your count and reading progress stay in this browser. When you share a note, readers receive only the link.

</div>
<div v-else>

[功课计数](/docs/mantra/0-counter) 可以用按钮或键盘操作。计数和阅读进度都保存在当前浏览器中。分享笔记时，读者只会收到文章链接。

</div>

<h2 id="笔记怎样生长" tabindex="-1"><span v-if="english">How notes grow</span> <span v-else>笔记怎样生长</span><a class="header-anchor" href="#笔记怎样生长" :aria-label="english ? 'Link to how notes grow' : '链接到笔记怎样生长'">&#8203;</a></h2>

<div v-if="english">

A [seed](/docs/?stage=seed) starts with a question or a fragment of an idea. I add to [growing notes](/docs/?stage=growing) as I learn and mark them [evergreen](/docs/?stage=evergreen) after review. I date each update so you can see how my thinking has changed.

</div>
<div v-else>

[萌芽](/docs/?stage=seed) 是刚记下的问题或片段。[生长](/docs/?stage=growing) 中的笔记会随实践继续补充。[成熟](/docs/?stage=evergreen) 留给作者复核过的整理。补记会标明日期，保留当时的想法和后来的体会。

</div>
