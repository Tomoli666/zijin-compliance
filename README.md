# 三亚紫金矿业跨境合规文本采集与展示平台（动态网站开发技术期末作业）

> 前后端分离动态网站：**React 18 + Vite** 前端，**Node.js + Express** 后端，**MySQL** 数据库。
> 主题沿用上学年《web 前端框架开发》课程项目“三亚紫金矿业跨境合规文本采集与前端展示平台”，本次按动态网站开发技术要求重构为真实数据库驱动的全栈应用。

## 一、项目结构

```
.
├── frontend/                 # React 前端工程
│   ├── src/
│   │   ├── api/              # Axios 接口封装
│   │   ├── components/       # 公共组件、首页/文本库/关键词/分析/关于子组件
│   │   ├── hooks/            # 自定义 Hooks（滚动渐显等）
│   │   ├── views/            # 五个路由页面
│   │   ├── App.jsx           # 路由配置
│   │   ├── main.jsx          # 入口
│   │   └── style.css         # 全局样式与设计变量
│   ├── public/               # 轮播视频、图标等静态素材
│   └── package.json
├── backend/                  # Node.js + Express 后端工程
│   ├── src/
│   │   ├── config/           # MySQL 连接池配置
│   │   ├── db/schema.sql     # 建库建表 SQL
│   │   ├── routes/           # docs / stats / keywords 路由
│   │   ├── data/             # 种子数据 complianceDocs.json
│   │   ├── scripts/seed.js   # 数据库初始化与数据导入脚本
│   │   ├── utils/            # 行记录到前端 JSON 的映射工具
│   │   └── server.js         # 服务入口
│   └── package.json
├── docs/                     # 课程报告、接口文档、数据库设计说明
└── README.md
```

## 二、技术选型

| 层 | 技术 | 说明 |
| --- | --- | --- |
| 前端框架 | React 18 + React Router 6 | 组件化 SPA，五个路由页面 |
| 前端构建 | Vite 5 | 开发服务器与生产打包 |
| HTTP 客户端 | Axios | 统一请求实例、响应拦截 |
| 可视化 | ECharts 5 + 原生 SVG | 饼图、条形图、雷达图、仪表盘、趋势线、网络图 |
| 后端框架 | Node.js + Express 4 | RESTful 接口、CORS 跨域 |
| 数据库 | MySQL 8.0 | 主表 + 关键词表 + 多对多关联表 |
| 数据驱动 | mysql2 连接池 | 后端从数据库读取，前端不再引用本地 JSON |

## 三、本地运行

### 1. 数据库准备

1. 本机安装并启动 MySQL 8.0；
2. 复制 `backend/.env.example` 为 `backend/.env`，填写本机数据库账号密码：

```
PORT=3001
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=你的MySQL密码
DB_NAME=zijin_compliance
CORS_ORIGIN=*
```

3. 导入表结构与种子数据（自动建库、建表、写入 30 条合规文本、142 个关键词及关联关系）：

```bash
cd backend
npm install
npm run seed
```

### 2. 启动后端

```bash
cd backend
npm run dev      # 开发模式，默认 http://127.0.0.1:3001
```

健康检查：`GET http://127.0.0.1:3001/api/health`

### 3. 启动前端

```bash
cd frontend
npm install
npm run dev      # 默认 http://127.0.0.1:5173
```

开发环境下 Vite 已将 `/api` 代理到后端 `3001` 端口，浏览器 Network 面板可看到真实后端接口请求。

### 4. 生产构建

```bash
cd frontend
npm run build    # 产物输出到 frontend/dist
```

## 四、线上部署地址（提交前填写）

| 项目 | 地址 |
| --- | --- |
| GitHub 仓库 | https://github.com/Tomoli666/zijin-compliance |
| 前端线上地址 | https://zijin-compliance.netlify.app |
| 后端接口地址 | https://zijin-compliance-api.netlify.app/api |
| 后端健康检查 | https://zijin-compliance-api.netlify.app/api/health |

> 技术栈实际落地：前端静态站点 + 后端 Node 云函数均托管在 Netlify，数据库使用 TiDB Cloud Serverless（MySQL 兼容，东京节点，TLS 加密连接）。
> 前端线上环境与后端不同源，接口基址由 `frontend/.env.production` 的 `VITE_API_BASE` 指定；后端通过环境变量 `DB_*` 连接云数据库，`CORS_ORIGIN=*`。

## 五、核心数据

- 合规文本：30 条
- 信源类型：7 类（政策文件、行业新闻、政策解读、法律法规、国际规则、企业报告、企业新闻）
- 合规主题：29 个
- 关键词：142 个（去重）
- 风险等级：高 10、中 17、低 3
- 业务环节：总部布局、投资设立、供应链物流、跨境结算、数据合规、海外采购、海外贸易、海外运营
- 覆盖地区：海南自贸港、中国、全球、欧洲、北美

## 六、主要接口

详见 [docs/接口文档.md](./docs/接口文档.md)。

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/health` | 服务健康检查 |
| GET | `/api/docs` | 文档列表（搜索/分类/风险/环节/排序/分页） |
| GET | `/api/docs/all` | 全部文档 |
| GET | `/api/docs/:id` | 文档详情 |
| GET | `/api/stats/overview` | 首页核心统计指标 |
| GET | `/api/stats/analysis` | 可视化页面聚合数据 |
| GET | `/api/keywords` | 关键词词云及频次 |
| GET | `/api/keywords/:name/related` | 关键词关联文献与分布透视 |

## 七、配套文档

| 文档 | 内容 |
| --- | --- |
| [docs/数据库设计说明.md](./docs/数据库设计说明.md) | 三张表的字段、索引、外键与种子数据说明 |
| [docs/接口文档.md](./docs/接口文档.md) | 8 个接口的参数、返回结构与示例 |
| [docs/部署说明.md](./docs/部署说明.md) | Vercel + Render + 云 MySQL，或云服务器 + 宝塔两种部署方案 |
| [docs/动态网站开发技术实验报告-刘旭.docx](./docs/动态网站开发技术实验报告-刘旭.docx) | 个人实验报告（Word） |
