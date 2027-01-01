---
date: '2024-04-02'
lang: en-US
tags: ["Architecture"]
description: "An introduction to virtualization, mapping and isolation."
---

# Virtualization

## Isomorphic:


<iframe loading="lazy" width="560" height="315" src="https://www.youtube.com/embed/BAmWgVjSosY?si=RxHgYt9mn3anjrxw" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>


直白解释: 两个东西结构完全一致 但是形态不同

## Virtualization

- Definition: Virtualization involves the construction of an ***isomorphism*** that maps a virtual *guest* system to a real (or physical) *host* system.

<img loading="lazy" decoding="async" width="1920" height="1404" src="./img/2024-04-02-21-18-25.webp" alt="Virtualization — 1">

- One host can have Multiple guests
- Guests vary in **quantity** and **type**
- One Guest can be in only one host at the same time, but can be migrated to another at a different point of time.
- Catogory:

<img loading="lazy" decoding="async" width="1920" height="1332" src="./img/2024-04-02-21-18-32.webp" alt="Virtualization — 2">

- Comparison betweeen Process Virtualization and System Virtualization