import { ResultCode, getResultCodeMessage } from '../constants/result-code.enum';

/**
 * 业务异常类
 */
export class BusinessException extends Error {
  private readonly code: ResultCode;

  constructor(code: ResultCode | string, message?: string) {
    super(message || (typeof code === 'string' && !Object.values(ResultCode).includes(code as ResultCode)
      ? code
      : getResultCodeMessage(code as ResultCode)));
    this.name = 'BusinessException';
    this.code = typeof code === 'string' && Object.values(ResultCode).includes(code as ResultCode)
      ? (code as ResultCode)
      : (typeof code === 'string' ? ResultCode.ERROR : code);
  }

  getCode(): ResultCode {
    return this.code;
  }
}
