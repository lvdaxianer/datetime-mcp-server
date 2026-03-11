/**
 * 类型定义模块
 * 定义 MCP 服务器使用的类型和接口
 * @author lvdaxianer
 * @date 2026-03-11
 */

/**
 * 获取当前时间工具的输入参数
 */
export interface GetCurrentDatetimeInput {
  /**
   * 日期时间格式
   * 支持的占位符:
   * - yyyy: 年份 (4位)
   * - MM: 月份 (01-12)
   * - dd: 日期 (01-31)
   * - HH: 小时 (00-23)
   * - mm: 分钟 (00-59)
   * - ss: 秒数 (00-59)
   * @default "yyyy-MM-dd"
   */
  format?: string;
}

/**
 * 工具输出结果
 */
export interface ToolOutput {
  text: string;
  formatted: string;
}
