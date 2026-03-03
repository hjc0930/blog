# NestJS Blog API

基于 NestJS + Prisma + TypeScript 构建的博客系统 API，从 Java Spring Boot 3.1.8 迁移而来，保持 API 完全兼容。

## 技术栈

| 组件    | 技术                       |
| ------- | -------------------------- |
| 框架    | NestJS 10.x                |
| ORM     | Prisma 5.x                 |
| 语言    | TypeScript 5.x             |
| 认证    | @nestjs/jwt + passport-jwt |
| 数据库  | MySQL 8.0                  |
| 缓存    | Redis (ioredis)            |
| API文档 | Swagger                    |

## 项目结构

```
├── prisma/
│   └── schema.prisma          # 数据库模型定义
├── src/
│   ├── common/                # 公共模块
│   │   ├── constants/         # 常量定义（错误码等）
│   │   ├── decorators/        # 自定义装饰器
│   │   ├── exceptions/        # 异常处理
│   │   ├── guards/            # 守卫（JWT、角色）
│   │   ├── interceptors/      # 拦截器（响应转换）
│   │   └── interfaces/        # 接口定义
│   ├── config/                # 配置文件
│   ├── modules/               # 业务模块
│   │   ├── auth/              # 认证模块
│   │   ├── article/           # 文章模块
│   │   └── user/              # 用户模块
│   ├── prisma/                # Prisma 服务
│   ├── app.module.ts          # 根模块
│   └── main.ts                # 入口文件
├── .env                       # 环境变量
├── package.json
└── tsconfig.json
```

## 快速开始

### 环境要求

- Node.js >= 18
- MySQL >= 8.0
- Redis (可选)

### 安装步骤

```bash
# 1. 安装依赖（自动生成 Prisma 客户端）
npm install

# 2. 配置环境变量
cp .env.example .env
# 编辑 .env 文件，配置数据库连接信息

# 3. 同步数据库结构
npx prisma migrate dev

# 4. 启动开发服务器
npm run start:dev
```

### 访问地址

- API 服务: http://localhost:3000/api
- Swagger 文档: http://localhost:3000/api-docs

## 环境配置

```env
# 数据库
DATABASE_URL="mysql://用户名:密码@localhost:3306/blog?schema=public"

# JWT
JWT_SECRET="blog-secret-key-for-jwt-token-generation-2024"
JWT_EXPIRATION="7d"

# Redis
REDIS_HOST="localhost"
REDIS_PORT=6379

# 应用
PORT=3000
NODE_ENV=development
```

## NPM 脚本

```bash
# 开发
npm run start:dev          # 启动开发服务器（热重载）
npm run start:debug        # 启动调试模式

# 构建
npm run build              # 构建生产版本
npm run start:prod         # 启动生产服务器

# 数据库
npm run prisma:generate    # 生成 Prisma 客户端
npm run prisma:migrate     # 执行数据库迁移
npm run prisma:studio      # 打开 Prisma Studio

# 代码质量
npm run lint               # ESLint 检查
npm run format             # Prettier 格式化
npm run test               # 运行测试
```

## API 接口

### 认证模块 `/api/auth`

| 方法 | 路径           | 描述     | 认证 |
| ---- | -------------- | -------- | ---- |
| POST | /auth/login    | 用户登录 | 否   |
| POST | /auth/register | 用户注册 | 否   |

### 文章模块 `/api/article`

| 方法   | 路径                  | 描述     | 认证 | 权限        |
| ------ | --------------------- | -------- | ---- | ----------- |
| POST   | /article              | 发布文章 | 是   | -           |
| PUT    | /article/:id          | 更新文章 | 是   | 作者/管理员 |
| DELETE | /article/:id          | 删除文章 | 是   | 作者/管理员 |
| GET    | /article/:id          | 获取详情 | 否   | -           |
| GET    | /article/list         | 分页查询 | 否   | -           |
| PUT    | /article/:id/publish  | 发布草稿 | 是   | 作者/管理员 |
| PUT    | /article/:id/offline  | 下架文章 | 是   | 作者/管理员 |
| PUT    | /article/:id/top      | 设置置顶 | 是   | 管理员      |
| PUT    | /article/:id/featured | 设置精选 | 是   | 管理员      |

## 统一响应格式

```typescript
interface Result<T> {
  code: string; // 状态码："20000" 表示成功
  message: string; // 提示信息
  data: T; // 响应数据
  timestamp: number; // 时间戳
}
```

**成功响应示例：**

```json
{
  "code": "20000",
  "message": "操作成功",
  "data": { ... },
  "timestamp": 1708888800000
}
```

**失败响应示例：**

```json
{
  "code": "10001",
  "message": "用户不存在",
  "data": null,
  "timestamp": 1708888800000
}
```

## 错误码

| 错误码       | 描述         |
| ------------ | ------------ |
| 20000        | 操作成功     |
| 50000        | 操作失败     |
| **用户相关** |              |
| 10001        | 用户不存在   |
| 10002        | 账号已存在   |
| 10003        | 密码错误     |
| 10004        | 账号已被锁定 |
| 10005        | 登录已过期   |
| 10006        | 邮箱已被注册 |
| **参数相关** |              |
| 20001        | 参数错误     |
| 20002        | 缺少必要参数 |
| **业务相关** |              |
| 30001        | 数据不存在   |
| 30002        | 数据已存在   |
| **权限相关** |              |
| 40001        | 未认证       |
| 40003        | 权限不足     |

## JWT 认证

- **算法**: HS512
- **有效期**: 7天
- **Claims**: userId, username, role

**请求头：**

```
Authorization: Bearer <token>
```

## 数据库模型

- **User** - 用户
- **Article** - 文章
- **Category** - 分类
- **Tag** - 标签
- **ArticleTag** - 文章标签关联
- **Comment** - 评论
- **LikeRecord** - 点赞记录
- **Collect** - 收藏

## 与 Java 版本的兼容性

本项目从 Java Spring Boot 3.1.8 迁移，保持以下兼容：

- API 路径和参数完全一致
- 响应格式完全一致
- JWT Token 格式兼容（可共用）
- 错误码完全一致

## License

MIT
