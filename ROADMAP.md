---
title: Paging PDF 路线图
type: roadmap
status: active
updated: 2026-12-19
---

# Paging PDF 路线图

本文件是本仓的**里程碑与版本号唯一权威**。版本规则见 [[AGENTS]] §三。

仓库现有 README 和 Apache-2.0 许可。A1 选择注入 Playwright 与 Electron 打印驱动。

## 一、版本与能力

| 里程碑 | 版本 | 目标 | 状态 | 依赖 |
| --- | --- | --- | --- | --- |
| [[M01-portable-pdf-print]] | `0.1.z` | 同一分页输入可由两种驱动打印 | ✅ 已完成 | A1 分页输出契约和当前双端打印路径 |
| [[M02-morphdoc-pdf-compatibility]] | `0.2.z` | MorphDoc 双端导出使用独立打印包 | ✅ 已完成 | M01 双端驱动及已验证的独立分页产物 |
| 薄兼容桥接与全仓锁步 | `0.6.0`–`0.8.1` | 核心驱动收口至 `@tidaltolabs/paging-engine/pdf`，本包保留薄重导出桥接并随 `markdown-kit` 锁步发布至 **`0.8.1`** | ✅ 已发布 | `markdown-kit v0.8.1` |

## 二、调研与决策索引

- [[01-morphdoc-pdf-baseline]] 保存宿主现有接口、资源与兼容证据。
- [[D1-injected-print-session]] 记录包边界。
- [[A1-pdf-driver-contract]] 记录共用流程与驱动契约。

## 三、接入与发布顺序

各仓先构建、测试和打包，MorphDoc 使用固定提交的产物做全链路对照。统一收口核对各仓版本、CHANGELOG、GitHub 标签、npm 完整性和 MorphDoc 的锁文件。三个源码子模块用于联调。
