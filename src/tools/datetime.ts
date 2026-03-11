/**
 * 日期时间工具模块
 * 实现获取当前时间的 MCP 工具
 * @author lvdaxianer
 * @date 2026-03-11
 */

import { z } from "zod";
import { formatDateTime, isValidFormat } from "../utils/formatter.js";
import type { GetCurrentDatetimeInput } from "../types.js";

/**
 * 获取当前时间工具的输入 Schema
 * 使用 Zod 进行运行时验证
 */
export const GetCurrentDatetimeSchema = z
  .object({
    format: z
      .string()
      .optional()
      .default("yyyy-MM-dd")
      .describe(
        "日期时间格式，支持的占位符: yyyy(年份), MM(月份), dd(日期), HH(小时), mm(分钟), ss(秒). 例如: 'yyyy-MM-dd' 或 'yyyy-MM-dd HH:mm:ss'"
      ),
  })
  .strict();

/**
 * 从 Zod Schema 推断输入类型
 */
export type GetCurrentDatetimeParams = z.infer<typeof GetCurrentDatetimeSchema>;

/**
 * 执行获取当前时间工具
 *
 * @param params - 工具输入参数
 * @returns 格式化后的当前时间字符串
 *
 * @throws {Error} 当格式字符串无效时抛出错误
 */
export function executeGetCurrentDatetime(
  params: GetCurrentDatetimeInput
): string {
  const format = params.format || "yyyy-MM-dd";

  if (!isValidFormat(format)) {
    throw new Error(
      `Invalid format: '${format}'. Supported placeholders: yyyy, MM, dd, HH, mm, ss`
    );
  }

  const formatted = formatDateTime(new Date(), format);
  return formatted;
}

/**
 * MCP 工具配置
 * 定义工具的元数据、描述和参数 Schema
 */
export const datetimeToolConfig = {
  name: "get_current_datetime" as const,
  title: "Get Current DateTime",
  description: `获取当前日期和时间，支持自定义格式化。

该工具返回当前的日期时间，可以指定返回的格式。如果不指定格式，默认返回 "yyyy-MM-dd" 格式。

支持的格式占位符:
  - yyyy: 4位年份 (例如: 2026)
  - MM: 2位月份 (01-12)
  - dd: 2位日期 (01-31)
  - HH: 24小时制小时 (00-23)
  - mm: 2位分钟 (00-59)
  - ss: 2位秒数 (00-59)

使用示例:
  - format="yyyy-MM-dd" -> "2026-03-11"
  - format="yyyy-MM-dd HH:mm:ss" -> "2026-03-11 14:30:00"
  - format="yyyy/MM/dd HH:mm" -> "2026/03/11 14:30"

注意事项:
  - 该工具始终返回当前时间，每次调用结果可能不同
  - 返回的是服务器本地时间`,
  inputSchema: GetCurrentDatetimeSchema,
  annotations: {
    readOnlyHint: true,
    destructiveHint: false,
    idempotentHint: false,
    openWorldHint: false,
  },
};
