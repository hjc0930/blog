import { ApiProperty } from '@nestjs/swagger';

export class LoginVo {
  @ApiProperty({ description: '访问令牌' })
  token: string;

  @ApiProperty({ description: '用户ID' })
  userId: string;

  @ApiProperty({ description: '用户名' })
  username: string;

  @ApiProperty({ description: '昵称' })
  nickname: string;

  @ApiProperty({ description: '头像' })
  avatar: string | null;

  @ApiProperty({ description: '角色' })
  role: string;
}
