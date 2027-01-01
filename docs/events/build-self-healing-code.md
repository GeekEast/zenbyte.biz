---
date: '2024-04-10'
lang: en-US
tags: ["AWS","AI"]
description: "How a code companion can use generative AI to help repair failing code."
---

# Build self-healing code with generative AI on AWS

- error happens
- ai review find cause and source code
- raise a PR for developer's review

## Generative AI Code Companion
- suggest and complete code
- explain and understand code
- transform and upgrade
  - Amazon Q to upgrade dependency version

## Self-healing Code

<p align="center"><img loading="lazy" decoding="async" width="1920" height="1327" style="display: block; width: 600px; margin: 0 auto;" src="./img/2024-04-10-11-52-06.webp" alt="Self-healing Code — 1"></p>

1. clone source code
2. create prompt
3. invoke Amazon Bedrock
4. write source code changes
5. create pull request

## What's Next?
- complex company repos
- chat in code review and agent update code accordingly.