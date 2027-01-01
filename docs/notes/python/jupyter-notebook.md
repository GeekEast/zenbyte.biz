---
date: '2024-04-02'
lang: en-US
tags: ["Python","Tools"]
description: "Set up Jupyter on macOS and manage the active environment."
---

# Jupyter Notebook

## Install on Mac

- Download [Python 3.+version Command Line Installer](https://www.anaconda.com/distribution/)

```bash
bash Anaconda3-xxx.sh
```

### Turn off `base` envrionment auto-setting

```bash
conda config --set auto_activate_base false
source ~/.zshrc # or soruce ~/.bashrc
```

### Activate & Deactivate Environment

```bash
conda activate base
conda deactivate
```