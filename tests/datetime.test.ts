/**
 * 日期时间工具测试
 * @author lvdaxianer
 * @date 2026-03-11
 */

import { describe, it, expect } from "vitest";
import {
  GetCurrentDatetimeSchema,
  executeGetCurrentDatetime,
  datetimeToolConfig,
} from "../src/tools/datetime.js";

describe("GetCurrentDatetimeSchema", () => {
  /**
   * 测试 Schema 接受默认格式
   */
  it("should accept default format", () => {
    const result = GetCurrentDatetimeSchema.safeParse({});
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.format).toBe("yyyy-MM-dd");
    }
  });

  /**
   * 测试 Schema 接受自定义格式
   */
  it("should accept custom format", () => {
    const result = GetCurrentDatetimeSchema.safeParse({
      format: "yyyy-MM-dd HH:mm:ss",
    });
    expect(result.success).toBe(true);
  });

  /**
   * 测试 Schema 拒绝额外字段
   */
  it("should reject extra fields", () => {
    const result = GetCurrentDatetimeSchema.safeParse({
      format: "yyyy-MM-dd",
      extra: "invalid",
    });
    expect(result.success).toBe(false);
  });
});

describe("executeGetCurrentDatetime", () => {
  /**
   * 测试默认格式输出
   */
  it("should return formatted datetime with default format", () => {
    const result = executeGetCurrentDatetime({});
    expect(result).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  /**
   * 测试自定义格式输出
   */
  it("should return formatted datetime with custom format", () => {
    const result = executeGetCurrentDatetime({
      format: "yyyy-MM-dd HH:mm:ss",
    });
    expect(result).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/);
  });

  /**
   * 测试空对象参数
   */
  it("should work with empty object", () => {
    const result = executeGetCurrentDatetime({});
    expect(result).toBeTruthy();
    expect(typeof result).toBe("string");
  });

  /**
   * 测试无效格式抛出错误
   */
  it("should throw error for invalid format", () => {
    expect(() => {
      executeGetCurrentDatetime({ format: "invalid" });
    }).toThrow();
  });

  /**
   * 测试时间部分格式
   */
  it("should format time only", () => {
    const result = executeGetCurrentDatetime({ format: "HH:mm:ss" });
    expect(result).toMatch(/^\d{2}:\d{2}:\d{2}$/);
  });
});

describe("datetimeToolConfig", () => {
  /**
   * 测试工具配置存在
   */
  it("should have correct tool name", () => {
    expect(datetimeToolConfig.name).toBe("get_current_datetime");
  });

  /**
   * 测试工具标题
   */
  it("should have title", () => {
    expect(datetimeToolConfig.title).toBe("Get Current DateTime");
  });

  /**
   * 测试工具描述
   */
  it("should have description", () => {
    expect(datetimeToolConfig.description).toBeTruthy();
    expect(datetimeToolConfig.description.length).toBeGreaterThan(0);
  });

  /**
   * 测试 annotations 配置
   */
  it("should have correct annotations", () => {
    expect(datetimeToolConfig.annotations.readOnlyHint).toBe(true);
    expect(datetimeToolConfig.annotations.destructiveHint).toBe(false);
    expect(datetimeToolConfig.annotations.idempotentHint).toBe(false);
    expect(datetimeToolConfig.annotations.openWorldHint).toBe(false);
  });
});
