/**
 * 统一返回结果接口 - 与Java项目保持一致
 */
export interface Result<T = any> {
  code: string;
  message: string;
  data: T;
  timestamp: number;
}

/**
 * 分页结果接口
 */
export interface PageResult<T> {
  records: T[];
  total: number;
  size: number;
  current: number;
  pages: number;
}
