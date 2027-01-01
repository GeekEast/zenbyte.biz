---
date: '2024-04-02'
lang: en-US
tags: ["Microservices","Containers"]
description: "How containers find services when their network locations change."
---

# Service Discovery

- Only used in containerized applications, where location of each service might change.
- usually used with tcp or grpc

## Alternative

- each service have a domain name
- use http call to do inter-service communication
- drawback: very slow compared to tcp/rpc method