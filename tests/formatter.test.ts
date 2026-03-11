/**
 * 日期时间格式化工具测试
 * @author lvdaxianer
 * @date 2026-03-11
 */

import { describe, it, expect } from "vitest";
import { formatDateTime, isValidFormat } from "../src/utils/formatter.js";

describe("formatDateTime", () => {
  /**
   * 测试默认格式 (yyyy-MM-dd)
   */
  it("should format date with default format", () => {
    const date = new Date("2026-03-11T14:30:00.000Z");
    const result = formatDateTime(date);
    // 只验证格式，不验证具体值（因为有时区差异）
    expect(result).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(result.startsWith("2026-03")).toBe(true);
  });

  /**
   * 测试完整日期时间格式
   */
  it("should format date with full datetime format", () => {
    const date = new Date("2026-03-11T14:30:45.123Z");
    const result = formatDateTime(date, "yyyy-MM-dd HH:mm:ss");
    // 验证格式正确，年月日正确
    expect(result).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/);
    expect(result.startsWith("2026-03-11")).toBe(true);
  });

  /**
   * 测试单个数字的补零
   */
  it("should pad single digits with zero", () => {
    const date = new Date("2026-01-05T09:05:07.005Z");
    const result = formatDateTime(date, "yyyy-MM-dd HH:mm:ss");
    // 验证格式正确
    expect(result).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/);
    expect(result.startsWith("2026-01-05")).toBe(true);
  });

  /**
   * 测试自定义分隔符
   */
  it("should support custom separators", () => {
    const date = new Date("2026-03-11T14:30:00.000Z");
    const result = formatDateTime(date, "yyyy/MM/dd");
    expect(result).toMatch(/^\d{4}\/\d{2}\/\d{2}$/);
    expect(result.startsWith("2026/03")).toBe(true);
  });

  /**
   * 测试时间部分格式
   */
  it("should format time components", () => {
    const date = new Date("2026-03-11T14:30:45.123Z");
    const result = formatDateTime(date, "HH:mm:ss");
    // 验证时间格式正确
    expect(result).toMatch(/^\d{2}:\d{2}:\d{2}$/);
  });

  /**
   * 测试毫秒格式
   */
  it("should format milliseconds", () => {
    const date = new Date("2026-03-11T14:30:45.123Z");
    const result = formatDateTime(date, "HH:mm:ss.SSS");
    // 验证毫秒格式正确
    expect(result).toMatch(/^\d{2}:\d{2}:\d{2}\.\d{3}$/);
  });

  /**
   * 测试不使用参数时使用当前时间
   */
  it("should use current date when no date provided", () => {
    const before = new Date();
    const result = formatDateTime();
    const after = new Date();

    // 简单验证结果格式正确
    expect(result).toMatch(/^\d{4}-\d{2}-\d{2}$/);

    // 验证年份在合理范围内
    const year = parseInt(result.split("-")[0]);
    expect(year).toBeGreaterThanOrEqual(before.getFullYear());
    expect(year).toBeLessThanOrEqual(after.getFullYear());
  });
});

describe("isValidFormat", () => {
  /**
   * 测试有效格式
   */
  it("should return true for valid formats", () => {
    expect(isValidFormat("yyyy-MM-dd")).toBe(true);
    expect(isValidFormat("yyyy-MM-dd HH:mm:ss")).toBe(true);
    expect(isValidFormat("HH:mm:ss")).toBe(true);
    expect(isValidFormat("yyyy/MM/dd")).toBe(true);
  });

  /**
   * 测试无效格式
   */
  it("should return false for invalid formats", () => {
    expect(isValidFormat("invalid")).toBe(false);
    expect(isValidFormat("")).toBe(false);
    expect(isValidFormat("2026-03-11")).toBe(false);
  });
});
