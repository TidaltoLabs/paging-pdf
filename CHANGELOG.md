---
title: Paging PDF 变更记录
type: changelog
status: active
updated: 2026-12-11
---

# Paging PDF 变更记录

## [0.9.2] - 2026-12-26

### 变更
- 随 `markdown-kit v0.9.2` 全 15 仓严格锁步对齐发布（对齐 `@tidaltolabs/paging-engine@0.9.2`，无功能行为变更）。

## [0.9.1] - 2026-12-26

### 变更
- 随 `markdown-kit v0.9.1` 全 15 仓严格锁步对齐发布（对齐 `@tidaltolabs/paging-engine@0.9.1`，无功能行为变更）。

## [0.9.0] - 2026-12-23

### 变更
- 随 `markdown-kit v0.9.0` 全 15 仓严格锁步对齐发布；同步升级 `@tidaltolabs/paging-engine` 至 `0.9.0`。

## [0.8.2] - 2026-12-19

### 变更
- 随 `markdown-kit v0.8.2` 全 14 仓严格锁步对齐发布。

## [0.8.1] - 2026-12-19

- 全 14 仓锁步对齐 `v0.8.1`（无功能行为变更）。

## [0.8.0] - 2026-12-19

### 变更
- 随 `markdown-kit v0.8.0` 全仓锁步升版发布，对齐 `@tidaltolabs/paging-engine@0.8.0`。

## [Unreleased]

## [0.7.4] - 2026-12-18

- 补齐 `"sideEffects": false` 声明并同步对齐 `@tidaltolabs/paging-engine` 至 `0.7.4`，随全生态锁步升版至 `0.7.4`。

## [0.7.3] - 2026-12-18

- 同步对齐 `@tidaltolabs/paging-engine` 至 `0.7.3` 并随全生态锁步升版至 `0.7.3`。

## [0.7.2] - 2026-12-17

- 同步对齐 `@tidaltolabs/paging-engine` 至 `0.7.2` 并随全生态锁步升版至 `0.7.2`。

## [0.7.1] - 2026-12-17

- 同步对齐 `@tidaltolabs/paging-engine` 至 `0.7.1` 并随全生态锁步升版至 `0.7.1`。

## [0.7.0] - 2026-12-17

- 收口为轻量兼容桥接层，从 `@tidaltolabs/paging-engine/pdf`、`/pdf/playwright`、`/pdf/electron` 透传重导出 PDF 驱动契约。
- 随 `markdown-kit` 全生态锁步统一升版至 `0.7.0`。

## [0.6.0] - 2026-12-15

- 随 `markdown-kit` 全生态锁步统一升级版本号至 `0.6.0`（无接口破坏性变更）。

## [0.2.1] - 2026-12-11

- 切换发布流水线至 GitHub Actions npm OIDC Trusted Publishing 溯源发布并完成版本验证。

## [0.2.0] - 2026-12-05

- 提供独立 PDF 生成编排及 Playwright、Electron 驱动。
- 保留原有分页结果、零打印边距、页面范围、打印背景和缩放设置。
- 增加逐文件覆盖率门禁、真实 Chromium 验证、独立 npm 消费测试与标签发布工作流。
