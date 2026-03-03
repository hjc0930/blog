import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { Result } from '../interfaces/result.interface';
import { BusinessException } from './business.exception';
import { ResultCode, getResultCodeMessage } from '../constants/result-code.enum';

@Catch()
export class AllExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let code: string = ResultCode.ERROR;
    let message: string = '操作失败';
    let status: number = HttpStatus.INTERNAL_SERVER_ERROR;

    if (exception instanceof BusinessException) {
      code = exception.getCode();
      message = exception.message;
      status = HttpStatus.OK; // 业务异常返回200，通过code判断
    } else if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
        const res = exceptionResponse as any;
        if (res.message) {
          message = Array.isArray(res.message) ? res.message.join(', ') : res.message;
        }
        if (res.statusCode === 401) {
          code = ResultCode.UNAUTHORIZED;
          message = getResultCodeMessage(ResultCode.UNAUTHORIZED);
        } else if (res.statusCode === 403) {
          code = ResultCode.FORBIDDEN;
          message = getResultCodeMessage(ResultCode.FORBIDDEN);
        }
      }
    } else if (exception instanceof Error) {
      message = exception.message;
      this.logger.error(`Unexpected error: ${exception.stack}`);
    }

    const result: Result<null> = {
      code,
      message,
      data: null,
      timestamp: Date.now(),
    };

    response.status(status).json(result);
  }
}
