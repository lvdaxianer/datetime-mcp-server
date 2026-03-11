/**
 * 日期时间格式化工具模块
 * 提供灵活的日期时间格式化功能，支持自定义格式字符串
 * @author lvdaxianer
 * @date 2026-03-11
 */

/**
 * 格式化日期时间
 * 支持的占位符:
 * - yyyy: 年份 (4位)
 * - MM: 月份 (01-12)
 * - dd: 日期 (01-31)
 * - HH: 小时 (00-23)
 * - mm: 分钟 (00-59)
 * - ss: 秒数 (00-59)
 * - SSS: 毫秒 (000-999)
 *
 * @param date - 要格式化的日期对象，默认为当前时间
 * @param format - 格式字符串，默认为 "yyyy-MM-dd"
 * @returns 格式化后的日期时间字符串
 *
 * @example
 * formatDateTime() // 返回 "2026-03-11"
 * formatDateTime(new Date(), "yyyy-MM-dd HH:mm:ss") // 返回 "2026-03-11 14:30:00"
 * formatDateTime(new Date(), "yyyy/MM/dd") // 返回 "2026/03/11"
 */
export function formatDateTime(date: Date = new Date(), format: string = "yyyy-MM-dd"): string {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();
  const milliseconds = date.getMilliseconds();

  return format
    .replace(/yyyy/g, String(year))
    .replace(/MM/g, String(month).padStart(2, "0"))
    .replace(/dd/g, String(day).padStart(2, "0"))
    .replace(/HH/g, String(hours).padStart(2, "0"))
    .replace(/mm/g, String(minutes).padStart(2, "0"))
    .replace(/ss/g, String(seconds).padStart(2, "0"))
    .replace(/SSS/g, String(milliseconds).padStart(3, "0"));
}

/**
 * 验证格式字符串是否有效
 * 检查是否包含支持的占位符组合
 *
 * @param format - 要验证的格式字符串
 * @returns 是否为有效格式
 *
 * @example
 * isValidFormat("yyyy-MM-dd") // 返回 true
 * isValidFormat("yyyy-MM-dd HH:mm:ss") // 返回 true
 * isValidFormat("invalid") // 返回 false
 */
export function isValidFormat(format: string): boolean {
  const supportedPlaceholders = ["yyyy", "MM", "dd", "HH", "mm", "ss", "SSS"];
  const regex = new RegExp(supportedPlaceholders.join("|"));
  return regex.test(format);
}
