---
date: '2024-04-10'
lang: en-US
tags: ["AWS","Architecture"]
description: "Session notes on building custom authorization for an application."
---

# Build Scalable Custom Authorization for Application in 30 minutes

## Overview of Authorization as a Service

- Why Authorization as a Service?
  - extracted from code
  - make audit easier
  - extra efforts like custom UI,etc
- [Amazon Verified Permissions](https://aws.amazon.com/verified-permissions/)

policy-based authorization:
- principal
- actions
- resource
- allow/deny


<p align="center"><img loading="lazy" decoding="async" width="1920" height="1133" style="display: block; width: 600px; margin: 0 auto;" src="./img/2024-04-10-15-05-23.webp" alt="Overview of Authorization as a Service — 1"></p>

<p align="center"><img loading="lazy" decoding="async" width="1920" height="1142" style="display: block; width: 600px; margin: 0 auto;" src="./img/2024-04-10-15-06-17.webp" alt="Overview of Authorization as a Service — 2"></p>


## Demo

<p align="center"><img loading="lazy" decoding="async" width="1254" height="720" style="display: block; width: 600px; margin: 0 auto;" src="./img/2024-04-10-15-09-30.webp" alt="Demo — 3"></p>

- what does `context` mean here in AVP?
- what is the **policy store**?
- AVP will send audit data to **cloud trail**.
- how to accommodate **RBAC** & **ABAC**?
- build in Rust!
- Cost: Consumption based model.

### Use Cases
<p align="center"><img loading="lazy" decoding="async" width="1920" height="1052" style="display: block; width: 600px; margin: 0 auto;" src="./img/2024-04-10-15-21-43.webp" alt="Use Cases — 4"></p>

<p align="center"><img loading="lazy" decoding="async" width="1920" height="1142" style="display: block; width: 600px; margin: 0 auto;" src="./img/2024-04-10-15-23-21.webp" alt="Use Cases — 5"></p>

<p align="center"><img loading="lazy" decoding="async" width="1920" height="1212" style="display: block; width: 600px; margin: 0 auto;" src="./img/2024-04-10-15-23-35.webp" alt="Use Cases — 6"></p>

<p align="center"><img loading="lazy" decoding="async" width="1920" height="1095" style="display: block; width: 600px; margin: 0 auto;" src="./img/2024-04-10-15-24-23.webp" alt="Use Cases — 7"></p>