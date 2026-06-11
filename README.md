# 工位急救包

一个面向职场沟通场景的小工具，支持：

- 高情商催人
- 部门通知生成
- 职场行动建议

线上页面默认调用同域代理接口 `/api/generate`。DeepSeek API Key 只配置在服务端环境变量里，不会写入前端页面。

## 文件说明

- `gongwei-master.html`：前端页面
- `api/generate.js`：Vercel Serverless 代理接口，负责调用 DeepSeek
- `vercel.json`：把网站根路径 `/` 指向 `gongwei-master.html`
- `DEPLOY.md`：详细部署说明
- `.env.example`：环境变量示例，不要填写真实密钥后提交

## 本地调试

复制 `.env.example` 为 `.env.local`，并填入自己的值：

```text
DEEPSEEK_API_KEY=你的 DeepSeek API Key
ACCESS_CODE=你的部门内部口令
DEEPSEEK_MODEL=deepseek-chat
```

安装依赖并启动：

```bash
npm install
npx vercel dev
```

打开：

```text
http://localhost:3000/gongwei-master.html
```

## 部署

推荐部署到 Vercel：

```bash
npx vercel --prod
```

在 Vercel 项目的环境变量中配置：

- `DEEPSEEK_API_KEY`
- `ACCESS_CODE`
- `DEEPSEEK_MODEL`，可选，默认 `deepseek-chat`

## 安全提醒

- 不要把真实 `DEEPSEEK_API_KEY` 提交到 GitHub。
- 不要提交 `.env.local`、`.vercel-auth`、`node_modules`。
- 如果部门口令泄露，去 Vercel 修改 `ACCESS_CODE` 后重新部署。
