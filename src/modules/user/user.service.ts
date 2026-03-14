import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../../entities';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  /**
   * 根据用户名查询用户
   */
  async getByUsername(username: string) {
    return this.userRepository.findOne({ where: { username, isDeleted: 0 } });
  }

  /**
   * 根据邮箱查询用户
   */
  async getByEmail(email: string) {
    return this.userRepository.findOne({ where: { email, isDeleted: 0 } });
  }

  /**
   * 根据ID查询用户
   */
  async getById(id: string) {
    return this.userRepository.findOne({ where: { id, isDeleted: 0 } });
  }

  /**
   * 更新最后登录信息
   */
  async updateLastLoginInfo(userId: string, ip: string) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (user) {
      user.lastLoginTime = new Date();
      user.lastLoginIp = ip;
      await this.userRepository.save(user);
    }
    return user;
  }
}
