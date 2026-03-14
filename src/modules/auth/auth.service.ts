import { Injectable, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from '../../entities';
import { LoginDto, RegisterDto, LoginVo } from './dto';
import { BusinessException } from '../../common/exceptions/business.exception';
import { ResultCode } from '../../common/constants/result-code.enum';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  /**
   * 用户登录
   */
  async login(dto: LoginDto, ip: string): Promise<LoginVo> {
    const { username, password } = dto;

    // 查找用户（支持用户名或邮箱登录）
    const user = await this.userRepository.findOne({
      where: [{ username, isDeleted: 0 }, { email: username, isDeleted: 0 }],
    });

    // 验证用户是否存在
    if (!user) {
      throw new BusinessException(ResultCode.USER_NOT_EXIST);
    }

    // 验证密码
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new BusinessException(ResultCode.USER_PASSWORD_ERROR);
    }

    // 验证账号状态
    if (user.status === 0) {
      throw new BusinessException(ResultCode.USER_ACCOUNT_LOCKED);
    }

    // 更新最后登录信息
    user.lastLoginTime = new Date();
    user.lastLoginIp = ip;
    await this.userRepository.save(user);

    // 生成Token
    const token = this.generateToken(user.id, user.username, user.role);

    this.logger.log(`用户登录成功: ${username}`);

    return {
      token,
      userId: user.id,
      username: user.username,
      nickname: user.nickname || user.username,
      avatar: user.avatar ?? null,
      role: user.role,
    };
  }

  /**
   * 用户注册
   */
  async register(dto: RegisterDto): Promise<LoginVo> {
    const { username, password, email, nickname } = dto;

    // 检查用户名是否已存在
    const existingUsername = await this.userRepository.findOne({
      where: { username, isDeleted: 0 },
    });
    if (existingUsername) {
      throw new BusinessException(ResultCode.USER_ACCOUNT_EXIST);
    }

    // 检查邮箱是否已存在
    const existingEmail = await this.userRepository.findOne({
      where: { email, isDeleted: 0 },
    });
    if (existingEmail) {
      throw new BusinessException(ResultCode.USER_EMAIL_EXIST);
    }

    // 创建新用户
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = this.userRepository.create({
      username,
      password: hashedPassword,
      email,
      nickname: nickname || username,
      role: 'USER',
      status: 1,
      gender: 0,
      isDeleted: 0,
    });

    await this.userRepository.save(user);

    this.logger.log(`用户注册成功: ${username}`);

    // 注册成功后自动登录
    const token = this.generateToken(user.id, user.username, user.role);

    return {
      token,
      userId: user.id,
      username: user.username,
      nickname: user.nickname || user.username,
      avatar: user.avatar ?? null,
      role: user.role,
    };
  }

  /**
   * 生成JWT Token
   * 使用HS512算法，与Java项目保持一致
   */
  private generateToken(
    userId: string,
    username: string,
    role: string,
  ): string {
    const payload = {
      userId,
      username,
      role,
    };

    const secret =
      this.configService.get<string>('jwt.secret') ||
      'blog-secret-key-for-jwt-token-generation-2024';
    const expiresIn =
      this.configService.get<string>('jwt.expiration') || '7d';

    return this.jwtService.sign(payload, {
      secret,
      expiresIn,
    });
  }
}
