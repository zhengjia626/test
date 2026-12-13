# 协同工作站（静态骨架）

双机协同网站开发维护场景的 P2-a 最小静态骨架。目标是在引入 Node 工具链之前，先验证「Windows 提交网站改动 → Mac mini 修改并构建 → 结果回传 → Windows 浏览器验收」的闭环。

## 技术栈

- 当前阶段：纯静态 HTML / CSS / JavaScript，零构建依赖
- 预览方式：Python 标准库 `http.server`
- 目标主栈（P2-b）：Vite + React + TypeScript + Tailwind CSS

## 本地预览

在仓库根目录执行：

```bash
python3 -m http.server 8080
```

然后访问 `http://127.0.0.1:8080`。

若需从 Windows 透过 Tailscale 访问 Mac mini 上的预览服务，建立隧道：

```bash
ssh -N -L 8080:127.0.0.1:8080 zhangzhengjia@100.111.128.102
```

## 文件说明

| 文件 | 用途 |
|---|---|
| `index.html` | 页面结构与语义标签 |
| `styles.css` | 深色主题与响应式栅格 |
| `app.js` | 交互占位；预留控制 API 探测入口 |
| `.gitignore` | 忽略缓存、依赖与环境变量文件 |

## 协同约定

- 所有网站任务携带 `task_id`、`executor`、`capability` 与 `idempotency_key`。
- 状态机：`queued → leased → running → completed / failed / awaiting_approval`。
- 结果需回传：状态、产物路径、测试与构建结论。
