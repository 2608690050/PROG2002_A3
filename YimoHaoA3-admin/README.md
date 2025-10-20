# Charity Events - Admin Dashboard (AngularJS)

这是使用AngularJS开发的管理端网站，用于管理慈善活动和注册数据。

## 功能特性

- **仪表板**: 显示所有慈善活动列表
- **创建活动**: 添加新的慈善活动
- **编辑活动**: 更新现有活动信息
- **删除活动**: 删除活动（如果有注册则阻止）
- **查看注册**: 显示活动的注册信息

## 技术栈

- AngularJS 1.8.2
- HTML5
- CSS3
- JavaScript ES6+

## 文件结构

```
SitongChengA3-admin/
├── index.html              # 主页面
├── js/
│   ├── app.js              # AngularJS应用配置
│   ├── services/
│   │   └── apiService.js   # API服务
│   └── controllers/
│       ├── dashboardController.js
│       ├── createController.js
│       └── editController.js
├── views/
│   ├── dashboard.html
│   ├── create.html
│   └── edit.html
├── css/
│   └── style.css
└── start.bat
```

## 使用方法

1. 确保API服务器正在运行 (http://localhost:3000)
2. 双击 `start.bat` 或在浏览器中打开 `index.html`
3. 使用管理功能管理慈善活动

## API依赖

管理端依赖以下API端点：
- `GET /api/events` - 获取所有活动
- `GET /api/events/:id` - 获取活动详情
- `POST /api/events` - 创建新活动
- `PUT /api/events/:id` - 更新活动
- `DELETE /api/events/:id` - 删除活动
- `GET /api/categories` - 获取分类列表
- `GET /api/register/event/:id` - 获取活动注册

## 安全说明

当前版本没有身份验证。在生产环境中应该添加适当的身份验证和授权机制。

## 部署说明

这是一个静态网站，可以部署到任何Web服务器。确保API_BASE常量指向正确的API服务器地址。


