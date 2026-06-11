# 工位急救包部署说明

这个版本适合分享给别人使用：

- 页面不展示 API PROXY 输入框。
- 页面默认调用同域代理接口 `/api/generate`。
- DeepSeek API Key 只放在服务端环境变量里，不会暴露在网页里。
- 用户第一次生成内容时，需要输入部门内部口令。

## 需要准备

1. 一个 DeepSeek API Key。
2. 一个部门内部口令，例如 `gongwei2026`。
3. 一个 Vercel 账号，或其他支持 Node.js Serverless Function 的部署平台。

## Vercel 部署

在项目根目录执行：

```bash
npm install
npx vercel
```

部署时或部署后，在 Vercel 项目的环境变量里配置：

```text
DEEPSEEK_API_KEY=你的 DeepSeek API Key
ACCESS_CODE=你的部门内部口令
```

可选环境变量：

```text
DEEPSEEK_MODEL=deepseek-chat
ALLOWED_ORIGIN=https://你的网页域名
```

配置完环境变量后，重新部署：

```bash
npx vercel --prod
```

## 使用方式

1. 打开 Vercel 给你的线上地址。
2. 第一次点击生成时，页面会提示输入部门内部口令。
3. 口令正确后，本次浏览器会话内不需要重复输入。

## 本地调试

创建 `.env.local`：

```text
DEEPSEEK_API_KEY=你的 DeepSeek API Key
ACCESS_CODE=你的部门内部口令
```

然后执行：

```bash
npm install
npx vercel dev
```

打开：

```text
http://localhost:3000/gongwei-master.html
```

## 安全提醒

- 不要把 `DEEPSEEK_API_KEY` 写进 HTML、JS 或 Git 仓库。
- 分享给同事时，只分享网页地址和部门口令。
- 如果担心被滥用，建议定期更换 `ACCESS_CODE`，并在代理服务上增加更严格的限流或登录。
