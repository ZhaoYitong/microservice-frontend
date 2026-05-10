# 微服务前端系统

这是一个基于 React 18 + Vite 5 + Ant Design 5 的微服务前端管理系统。

## 项目特性

✅ **React 18** - 最新的React版本  
✅ **Vite 5** - 极速开发工具  
✅ **Ant Design 5** - 企业级UI组件库  
✅ **React Router 6** - 现代路由解决方案  
✅ **Axios** - HTTP客户端  

## 功能模块

### 用户管理 (`/users`)
- 查看用户列表
- 添加新用户
- 编辑用户信息
- 删除用户
- 用户表单验证

### 订单管理 (`/orders`)
- 查看订单列表
- 创建新订单
- 编辑订单状态
- 删除订单
- 订单状态管理

### 商品管理 (`/products`)
- 查看商品列表
- 添加新商品
- 编辑商品信息
- 删除商品
- 库存管理

## 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/ZhaoYitong/microservice-frontend.git
cd microservice-frontend
```

### 2. 安装依赖

```bash
npm install
```

### 3. 启动开发服务器

```bash
npm run dev
```

访问 `http://localhost:5173`

## 项目结构

```
src/
├── components/
│   └── AppLayout.jsx          # 应用主布局
├── pages/
│   ├── Users.jsx              # 用户管理页面
│   ├── Orders.jsx             # 订单管理页面
│   └── Products.jsx           # 商品管理页面
├── services/
│   ├── api.js                 # Axios 配置
│   └── index.js               # API 服务封装
├── App.jsx                    # 应用入口
├── main.jsx                   # React 启动文件
└── index.css                  # 全局样式
```

## API 配置

API 基础地址在 `src/services/api.js` 中配置：

```javascript
const API_BASE_URL = 'http://localhost:8888'
```

## 后端服务

前端通过 API 网关与后端微服务通信：

| 模块 | 基础路径 | 端口 |
|------|---------|------|
| 用户服务 | `/user/api` | 8081 |
| 订单服务 | `/order/api` | 8082 |
| 商品服务 | `/product/api` | 8083 |
| API网关 | - | 8888 |

## 构建

### 生产构建

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| React | 18.x | UI框架 |
| Vite | 5.x | 构建工具 |
| Ant Design | 5.x | UI组件库 |
| React Router | 6.x | 路由管理 |
| Axios | 1.x | HTTP客户端 |

## 开发指南

### 添加新的 API 服务

在 `src/services/index.js` 中添加：

```javascript
export const newService = {
  getAll: () => api.get('/new/api/items'),
  create: (data) => api.post('/new/api/items', data),
  // ...
}
```

### 添加新的页面

1. 在 `src/pages/` 创建新文件
2. 在 `src/App.jsx` 中添加路由
3. 在 `src/components/AppLayout.jsx` 中添加菜单项

## 常见问题

### Q: 如何修改API地址？
A: 修改 `src/services/api.js` 中的 `API_BASE_URL`

### Q: 如何添加新的菜单项？
A: 编辑 `src/components/AppLayout.jsx` 中的 `menuItems`

### Q: 如何修改主题色？
A: Ant Design 支持在 `vite.config.js` 中配置主题

## 贡献

欢迎提交 Issue 和 Pull Request！

## License

MIT
