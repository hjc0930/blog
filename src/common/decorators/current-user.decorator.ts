import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/**
 * 当前用户信息接口
 */
export interface CurrentUserData {
  userId: string;
  username: string;
  role: string;
}

/**
 * 获取当前登录用户的装饰器
 */
export const CurrentUser = createParamDecorator(
  (data: keyof CurrentUserData | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user as CurrentUserData;

    if (!user) {
      return null;
    }

    return data ? user[data] : user;
  },
);

/**
 * 判断当前用户是否是管理员
 */
export const IsAdmin = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): boolean => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user as CurrentUserData;
    return user?.role === 'ADMIN';
  },
);
