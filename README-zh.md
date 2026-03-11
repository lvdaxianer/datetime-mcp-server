# datetime-mcp-server

[English Version](./README.md)

## 概述

`datetime-mcp-server` 是一个 Model Context Protocol (MCP) 服务器，提供获取当前日期和时间的功能，支持自定义格式。

## 功能特点

- 获取当前日期时间，支持自定义格式
- 默认格式：`yyyy-MM-dd`（例如："2026-03-11"）
- 支持多种格式占位符：`yyyy`、`MM`、`dd`、`HH`、`mm`、`ss`
- 同时支持 stdio 和 HTTP 传输模式

## 安装

```bash
# 全局安装
npm install -g datetime-mcp-server

# 或直接使用 npx 运行
npx datetime-mcp-server
```

## 使用方法

### 命令行 (stdio)

```bash
# 使用 stdio 模式运行（默认）
npx datetime-mcp-server
```

### HTTP 服务器

```bash
# 在端口 3000 运行 HTTP 服务器
TRANSPORT=http npx datetime-mcp-server

# 自定义端口
PORT=8080 TRANSPORT=http npx datetime-mcp-server
```

### Claude Code 集成

添加到 `~/.claude.json`：

```json
{
  "mcpServers": {
    "datetime": {
      "command": "npx",
      "args": ["-y", "datetime-mcp-server"]
    }
  }
}
```

## 可用工具

### get_current_datetime

获取当前日期和时间，支持自定义格式。

**参数：**

| 参数 | 类型 | 必填 | 默认值 | 描述 |
|------|------|------|--------|------|
| format | string | 否 | `yyyy-MM-dd` | 日期格式字符串 |

**格式占位符：**

| 占位符 | 描述 | 示例 |
|--------|------|------|
| yyyy | 4位年份 | 2026 |
| MM | 2位月份 | 01-12 |
| dd | 2位日期 | 01-31 |
| HH | 24小时制小时 | 00-23 |
| mm | 2位分钟 | 00-59 |
| ss | 2位秒数 | 00-59 |

**使用示例：**

```json
{
  "name": "get_current_datetime",
  "arguments": {}
}
// 返回: "2026-03-11"

{
  "name": "get_current_datetime",
  "arguments": {
    "format": "yyyy-MM-dd HH:mm:ss"
  }
}
// 返回: "2026-03-11 14:30:45"

{
  "name": "get_current_datetime",
  "arguments": {
    "format": "yyyy/MM/dd HH:mm"
  }
}
// 返回: "2026/03/11 14:30"
```

## 开发

```bash
# 安装依赖
npm install

# 运行测试
npm test

# 构建
npm run build
```

## 许可证

MIT
