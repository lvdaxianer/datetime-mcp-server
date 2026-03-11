#!/usr/bin/env node
/**
 * datetime-mcp-server 入口文件
 * 
 * MCP 服务器，用于获取当前日期和时间，支持自定义格式
 * 
 * 使用方式:
 *   - stdio 模式: 直接运行 `node dist/index.js`
 *   - HTTP 模式: `TRANSPORT=http PORT=3000 node dist/index.js`
 * 
 * @author lvdaxianer
 * @date 2026-03-11
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import express from "express";
import { z } from "zod";

import {
  datetimeToolConfig,
  GetCurrentDatetimeSchema,
  executeGetCurrentDatetime,
} from "./tools/datetime.js";

/**
 * 创建 MCP 服务器实例
 * 配置服务器名称和版本
 */
const server = new McpServer({
  name: "datetime-mcp-server",
  version: "1.0.0",
});

/**
 * 注册获取当前时间工具
 * 
 * 工具功能:
 *   - 获取当前日期时间
 *   - 支持自定义格式 (默认为 yyyy-MM-dd)
 * 
 * 参数:
 *   - format: 日期时间格式字符串 (可选)
 * 
 * 返回:
 *   - 格式化后的当前时间字符串
 */
server.registerTool(
  datetimeToolConfig.name,
  {
    title: datetimeToolConfig.title,
    description: datetimeToolConfig.description,
    inputSchema: datetimeToolConfig.inputSchema,
    annotations: datetimeToolConfig.annotations,
  },
  async (params: z.infer<typeof GetCurrentDatetimeSchema>) => {
    const formatted = executeGetCurrentDatetime(params);

    return {
      content: [
        {
          type: "text" as const,
          text: formatted,
        },
      ],
      structuredContent: {
        formatted,
        timestamp: new Date().toISOString(),
      },
    };
  }
);

/**
 * 使用 stdio 传输方式运行服务器
 * 适用于本地命令行调用和 Claude Code 集成
 */
async function runStdio(): Promise<void> {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("datetime-mcp-server running via stdio");
}

/**
 * 使用 HTTP 传输方式运行服务器
 * 适用于远程服务部署
 * 
 * 环境变量:
 *   - PORT: 服务器端口 (默认 3000)
 */
async function runHttp(): Promise<void> {
  const app = express();
  app.use(express.json());

  /**
   * MCP 端点
   * 处理所有 MCP 协议请求
   */
  app.post("/mcp", async (req, res) => {
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
      enableJsonResponse: true,
    });

    res.on("close", () => transport.close());

    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  });

  /**
   * 健康检查端点
   */
  app.get("/health", (_req, res) => {
    res.json({ status: "ok", server: "datetime-mcp-server" });
  });

  const port = parseInt(process.env.PORT || "3000");
  app.listen(port, () => {
    console.error(`datetime-mcp-server running on http://localhost:${port}/mcp`);
  });
}

/**
 * 主函数
 * 根据环境变量选择传输方式
 */
async function main(): Promise<void> {
  const transport = process.env.TRANSPORT || "stdio";

  if (transport === "http") {
    await runHttp();
  } else {
    await runStdio();
  }
}

/**
 * 启动服务器
 * 捕获并记录错误
 */
main().catch((error) => {
  console.error("Server error:", error);
  process.exit(1);
});
