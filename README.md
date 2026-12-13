# 协同工作站

双机协同网站开发维护场景的验证站点。目标是在 Mac mini 上完成代码修改、测试与构建，由 Windows 负责需求拆解与浏览器验收。

## 技术栈

- 框架：Vite 6 + React 19 + TypeScript 5.7
- 样式：Tailwind CSS 4（通过 `@tailwindcss/vite` 插件接入）
- Node 版本：22.24.0（见 `.nvmrc`），安装位置 `~/.local/node`

## 常用命令

```bash
npm ci              # 按 lock 文件精确安装依赖
npm run dev         # 本地开发服务，监听 127.0.0.1:5173
npm run build       # 类型检查 + 生产构建，产物在 dist/
npm run preview     # 预览生产构建，监听 127.0.0.1:4173
```

## 本地预览（Windows 侧）

在 Mac mini 启动 dev server：

```bash
cd ~/agent-work/sites/test
export PATH="$HOME/.local/node/bin:$PATH"
npm run dev
```

在 Windows 建立隧道：

```bash
ssh -N -L 5173:127.0.0.1:5173 zhangzhengjia@100.111.128.102
```

随后访问 `http://127.0.0.1:5173`。

## 迁移与备份

- 代码、依赖清单与 lock 文件全部在 Git 中，一次 push 即完成备份。
- 迁移到新机器：解压 Node 22 LTS 到 `~/.local/node`，`git clone` 后执行 `npm ci`。
- Node 版本由 `.nvmrc` 声明，便于人工或版本管理器对齐。

## 协同约定

- 所有网站任务携带 `task_id`、`executor`、`capability` 与 `idempotency_key`。
- 状态机：`queued → leased → running → completed / failed / awaiting_approval`。
- 结果需回传：状态、产物路径、测试与构建结论。
