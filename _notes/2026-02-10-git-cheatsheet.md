---
layout: post
title: "Git 常用命令速查"
date: 2026-02-10
tags: [Git, 效率工具]
excerpt: "一份 Git 常用命令速查表，涵盖日常开发中最常用的场景。"
---

这是一份 **Git 常用命令速查表**，覆盖日常开发中最常用的场景。

## 基础操作

| 操作 | 命令 | 说明 |
|------|------|------|
| 克隆仓库 | `git clone <url>` | 复制远程仓库到本地 |
| 查看状态 | `git status` | 查看工作区状态 |
| 暂存 | `git add <file>` | 将文件加入暂存区 |
| 提交 | `git commit -m "msg"` | 提交暂存内容 |
| 推送 | `git push` | 推送到远程 |
| 拉取 | `git pull` | 拉取远程更新 |

## 分支操作

```bash
# 创建并切换分支
git checkout -b feature/xxx

# 切换分支
git checkout main

# 查看分支
git branch -a

# 合并分支
git merge feature/xxx
```

## 撤销与回退

- `git reset HEAD <file>` - 取消暂存
- `git checkout -- <file>` - 丢弃工作区改动
- `git log --oneline` - 查看简洁提交历史

> 在使用 `reset` 等危险操作前，请务必确认没有重要的未提交内容。

希望这份速查表对你有帮助。
