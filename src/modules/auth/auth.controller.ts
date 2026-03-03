import { Controller, Post, Body, Ip } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto, RegisterDto, LoginVo } from './dto';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('认证管理')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('login')
  @ApiOperation({ summary: '用户登录', description: '使用用户名或邮箱登录' })
  async login(@Body() dto: LoginDto, @Ip() ip: string): Promise<LoginVo> {
    return this.authService.login(dto, ip);
  }

  @Public()
  @Post('register')
  @ApiOperation({ summary: '用户注册', description: '注册新用户' })
  async register(@Body() dto: RegisterDto): Promise<LoginVo> {
    return this.authService.register(dto);
  }
}
