import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsEmail,
  MinLength,
  MaxLength,
  Matches,
  IsOptional,
} from 'class-validator';

export class RegisterDto {
  @ApiProperty({
    description: '用户名',
    required: true,
    example: 'testuser',
    minLength: 3,
    maxLength: 20,
  })
  @IsString()
  @IsNotEmpty({ message: '用户名不能为空' })
  @MinLength(3, { message: '用户名长度必须在3-20个字符之间' })
  @MaxLength(20, { message: '用户名长度必须在3-20个字符之间' })
  @Matches(/^[a-zA-Z0-9_]+$/, { message: '用户名只能包含字母、数字和下划线' })
  username: string;

  @ApiProperty({
    description: '密码',
    required: true,
    example: '123456',
    minLength: 6,
    maxLength: 20,
  })
  @IsString()
  @IsNotEmpty({ message: '密码不能为空' })
  @MinLength(6, { message: '密码长度必须在6-20个字符之间' })
  @MaxLength(20, { message: '密码长度必须在6-20个字符之间' })
  password: string;

  @ApiProperty({
    description: '邮箱',
    required: true,
    example: 'test@example.com',
  })
  @IsEmail({}, { message: '邮箱格式不正确' })
  @IsNotEmpty({ message: '邮箱不能为空' })
  email: string;

  @ApiProperty({
    description: '昵称',
    required: false,
    example: '测试用户',
  })
  @IsString()
  @IsOptional()
  nickname?: string;
}
