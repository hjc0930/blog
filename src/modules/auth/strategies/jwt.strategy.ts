import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { EntityManager } from '@mikro-orm/core';
import { User } from '../../../entities';

export interface JwtPayload {
  userId: string;
  username: string;
  role: string;
  iat?: number;
  exp?: number;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    private readonly em: EntityManager,
  ) {
    const secret =
      configService.get<string>('jwt.secret') ||
      'blog-secret-key-for-jwt-token-generation-2024';
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret,
    });
  }

  async validate(payload: JwtPayload) {
    const user = await this.em.findOne(User, {
      id: payload.userId,
      isDeleted: 0,
    });

    if (!user) {
      throw new UnauthorizedException();
    }

    if (user.status === 0) {
      throw new UnauthorizedException('账号已被锁定');
    }

    return {
      userId: user.id,
      username: user.username,
      role: user.role,
    };
  }
}
