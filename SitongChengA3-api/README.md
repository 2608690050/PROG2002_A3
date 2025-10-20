# Charity Events API (Assessment 3)

这是慈善活动管理系统的RESTful API服务器，使用Node.js和Express.js开发。

## 功能特性

- **活动管理**: 完整的CRUD操作
- **注册管理**: 处理用户注册
- **分类管理**: 管理活动分类
- **数据验证**: 输入验证和错误处理
- **数据完整性**: 外键约束和删除保护

## 技术栈

- Node.js
- Express.js
- MySQL2
- CORS
- dotenv

## API端点

### 活动 (Events)
- `GET /api/events/home` - 获取首页活动
- `GET /api/events` - 获取活动列表（支持筛选）
- `GET /api/events/:id` - 获取单个活动详情
- `POST /api/events` - 创建新活动
- `PUT /api/events/:id` - 更新活动
- `DELETE /api/events/:id` - 删除活动
- `POST /api/events/:id/register` - 注册活动

### 分类 (Categories)
- `GET /api/categories` - 获取所有分类

### 注册 (Registrations)
- `GET /api/register` - 获取所有注册
- `GET /api/register/event/:eventId` - 获取活动注册
- `POST /api/register` - 创建注册
- `DELETE /api/register/:id` - 删除注册

### 健康检查
- `GET /api/health` - API健康状态

## 安装和运行

1. 安装依赖：
```bash
npm install
```

2. 配置环境变量（创建.env文件）：
```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=charityevents_db
PORT=3000
```

3. 导入数据库：
```bash
mysql -u root -p < sql/charityevents_db.sql
```

4. 启动服务器：
```bash
npm start
```

或使用开发模式：
```bash
npm run dev
```

## 数据库结构

### 表结构
- `organisations` - 组织信息
- `categories` - 活动分类
- `events` - 慈善活动
- `registrations` - 用户注册

### 关系
- events.category_id → categories.id
- events.organisation_id → organisations.id
- registrations.event_id → events.id

## 部署说明

1. 确保MySQL服务器运行
2. 导入数据库结构
3. 配置环境变量
4. 启动Node.js服务器
5. 配置反向代理（如Nginx）用于生产环境

## 安全考虑

- 输入验证和清理
- SQL注入防护
- CORS配置
- 错误信息过滤
- 数据完整性约束


