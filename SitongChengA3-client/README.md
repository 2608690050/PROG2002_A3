# 慈善活动平台 - 客户端网站

## 项目概述

这是慈善活动平台的客户端网站，使用AngularJS 1.8.2框架开发，提供用户浏览和注册慈善活动的功能。

## 功能特性

### ✅ 核心功能
- **活动浏览**：展示所有活跃的慈善活动
- **活动搜索**：支持关键词和位置搜索
- **活动详情**：查看完整的活动信息
- **用户注册**：注册参加慈善活动
- **注册统计**：显示活动注册信息

### ✅ 技术特性
- **AngularJS框架**：使用AngularJS 1.8.2
- **单页应用**：路由管理，无页面刷新
- **响应式设计**：支持移动端和桌面端
- **API集成**：与后端API完全集成
- **表单验证**：客户端数据验证

## 文件结构

```
SitongChengA3-client/
├── index.html              # 主页面文件
├── assets/
│   └── style.css           # 样式文件
├── views/                  # 页面模板
│   ├── home.html          # 首页模板
│   ├── search.html        # 搜索页面模板
│   ├── event-detail.html  # 活动详情模板
│   └── register.html      # 注册页面模板
├── start.bat              # 启动脚本
└── README.md              # 说明文档
```

## 页面功能

### 1. 首页 (`/`)
- 展示活跃和即将举行的活动
- 活动卡片式布局
- 活动状态标识
- 快速导航到搜索页面

### 2. 搜索页面 (`/search`)
- 关键词搜索
- 位置筛选
- 搜索结果展示
- 清除筛选功能

### 3. 活动详情页面 (`/event/:id`)
- 完整活动信息展示
- 活动图片和描述
- 票务信息
- 注册统计信息
- 注册按钮

### 4. 注册页面 (`/register/:id`)
- 活动信息摘要
- 用户信息表单
- 票数选择
- 费用计算
- 表单验证

## 技术实现

### AngularJS应用结构
```javascript
angular.module('charityApp', ['ngRoute'])
  .config(['$routeProvider', function($routeProvider) {
    // 路由配置
  }])
  .service('ApiService', ['$http', 'API_BASE', function($http, API_BASE) {
    // API服务
  }])
  .controller('HomeController', ['$scope', 'ApiService', function($scope, ApiService) {
    // 首页控制器
  }])
  // ... 其他控制器
```

### API集成
- **获取首页活动**：`GET /api/events/home`
- **搜索活动**：`GET /api/events`
- **获取活动详情**：`GET /api/events/:id`
- **用户注册**：`POST /api/register`
- **获取注册信息**：`GET /api/register/event/:id`

### 数据流
1. 用户访问页面
2. 控制器调用API服务
3. API服务发送HTTP请求
4. 后端返回数据
5. 控制器更新$scope
6. 视图自动更新

## 部署说明

### 本地开发
1. 确保API服务器运行在 `http://localhost:3000`
2. 直接打开 `index.html` 文件
3. 或使用本地服务器（如Live Server）

### 生产部署
1. 上传所有文件到Web服务器
2. 修改 `index.html` 中的 `API_BASE` 常量
3. 确保API服务器可访问
4. 配置CORS允许跨域访问

## 浏览器支持

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 注意事项

1. **API依赖**：需要API服务器正常运行
2. **CORS设置**：确保API服务器允许跨域访问
3. **网络连接**：需要稳定的网络连接
4. **JavaScript**：需要启用JavaScript

## 故障排除

### 常见问题
1. **页面空白**：检查API服务器是否运行
2. **数据不显示**：检查网络连接和API地址
3. **注册失败**：检查表单验证和API响应
4. **样式问题**：检查CSS文件路径

### 调试方法
1. 打开浏览器开发者工具
2. 查看Console错误信息
3. 检查Network请求状态
4. 验证API响应数据

## 更新日志

### v1.0.0 (2025-01-XX)
- 初始版本发布
- 完整的AngularJS应用
- 所有核心功能实现
- 响应式设计完成