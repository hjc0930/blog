/**
 * 返回码枚举 - 与Java项目保持一致
 */
export enum ResultCode {
  SUCCESS = '20000',
  ERROR = '50000',

  // 用户相关 1000-1999
  USER_NOT_EXIST = '10001',
  USER_ACCOUNT_EXIST = '10002',
  USER_PASSWORD_ERROR = '10003',
  USER_ACCOUNT_LOCKED = '10004',
  USER_LOGIN_EXPIRED = '10005',
  USER_EMAIL_EXIST = '10006',

  // 参数相关 2000-2999
  PARAM_ERROR = '20001',
  PARAM_MISSING = '20002',

  // 业务相关 3000-3999
  DATA_NOT_EXIST = '30001',
  DATA_EXIST = '30002',

  // 权限相关 4000-4999
  UNAUTHORIZED = '40001',
  FORBIDDEN = '40003',
}

/**
 * 返回码消息映射
 */
export const ResultCodeMessage: Record<ResultCode, string> = {
  [ResultCode.SUCCESS]: '操作成功',
  [ResultCode.ERROR]: '操作失败',
  [ResultCode.USER_NOT_EXIST]: '用户不存在',
  [ResultCode.USER_ACCOUNT_EXIST]: '账号已存在',
  [ResultCode.USER_PASSWORD_ERROR]: '密码错误',
  [ResultCode.USER_ACCOUNT_LOCKED]: '账号已被锁定',
  [ResultCode.USER_LOGIN_EXPIRED]: '登录已过期',
  [ResultCode.USER_EMAIL_EXIST]: '邮箱已被注册',
  [ResultCode.PARAM_ERROR]: '参数错误',
  [ResultCode.PARAM_MISSING]: '缺少必要参数',
  [ResultCode.DATA_NOT_EXIST]: '数据不存在',
  [ResultCode.DATA_EXIST]: '数据已存在',
  [ResultCode.UNAUTHORIZED]: '未认证',
  [ResultCode.FORBIDDEN]: '权限不足',
};

/**
 * 获取错误码对应的消息
 */
export function getResultCodeMessage(code: ResultCode): string {
  return ResultCodeMessage[code] || '未知错误';
}
