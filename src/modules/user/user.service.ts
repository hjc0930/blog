import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/core';
import { User } from '../../entities';

@Injectable()
export class UserService {
  constructor(private readonly em: EntityManager) {}

  /**
   * 根据用户名查询用户
   */
  async getByUsername(username: string) {
    return this.em.findOne(User, { username, isDeleted: 0 });
  }

  /**
   * 根据邮箱查询用户
   */
  async getByEmail(email: string) {
    return this.em.findOne(User, { email, isDeleted: 0 });
  }

  /**
   * 根据ID查询用户
   */
  async getById(id: string) {
    return this.em.findOne(User, { id, isDeleted: 0 });
  }

  /**
   * 更新最后登录信息
   */
  async updateLastLoginInfo(userId: string, ip: string) {
    const user = await this.em.findOne(User, { id: userId });
    if (user) {
      user.lastLoginTime = new Date();
      user.lastLoginIp = ip;
      await this.em.flush();
    }
    return user;
  }
}
