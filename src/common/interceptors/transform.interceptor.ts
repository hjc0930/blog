import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Result } from '../interfaces/result.interface';
import { ResultCode, getResultCodeMessage } from '../constants/result-code.enum';

/**
 * 响应转换拦截器
 * 将所有响应转换为统一格式
 */
@Injectable()
export class TransformInterceptor<T>
  implements NestInterceptor<T, Result<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<Result<T>> {
    return next.handle().pipe(
      map((data) => ({
        code: ResultCode.SUCCESS,
        message: getResultCodeMessage(ResultCode.SUCCESS),
        data: data ?? null,
        timestamp: Date.now(),
      })),
    );
  }
}
