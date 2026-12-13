import { useEffect, useState } from "react"

type StatusCard = {
  title: string
  value: string
  note: string
}

const cards: StatusCard[] = [
  { title: "控制 API", value: "静态就绪", note: "Mac mini 本机 127.0.0.1:8765" },
  { title: "本地推理", value: "3 个模型", note: "Ollama · qwen 系列" },
  { title: "协同链路", value: "Tailscale + SSH", note: "Windows → Mac mini" },
]

const contract = `{
  "task_id": "task-20261213-001",
  "executor": "mac-mini",
  "capability": "website.qa",
  "idempotency_key": "task-20261213-001"
}`

function App() {
  const [apiStatus, setApiStatus] = useState("检测中…")

  useEffect(() => {
    // P2-b 预留：通过同源代理探测 http://127.0.0.1:8765/health
    // fetch("/api/health").then(r => r.json()).then(d => setApiStatus(d.status))
    setApiStatus("静态就绪")
  }, [])

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <header className="mb-10">
          <p className="mb-2 text-xs font-medium uppercase tracking-widest text-teal-400">
            Windows × Mac mini
          </p>
          <h1 className="mb-3 text-4xl font-medium leading-tight">双机协同工作站</h1>
          <p className="m-0 text-base leading-relaxed text-zinc-400">
            这是一个用于验证网站开发与维护闭环的最小站点。当前运行于 Vite + React + TypeScript + Tailwind。
          </p>
        </header>

        <section className="mb-8 grid gap-4 sm:grid-cols-3" aria-label="协同组件状态">
          {cards.map((card) => {
            const value = card.title === "控制 API" ? apiStatus : card.value
            return (
              <article
                key={card.title}
                className="rounded-xl border border-zinc-800 bg-zinc-900 p-5"
              >
                <h2 className="m-0 mb-3 text-sm font-medium text-zinc-400">{card.title}</h2>
                <p className="m-0 mb-1.5 text-xl text-zinc-100">{value}</p>
                <p className="m-0 text-xs text-zinc-500">{card.note}</p>
              </article>
            )
          })}
        </section>

        <section className="mb-10 rounded-xl border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="m-0 mb-2.5 text-lg font-medium">任务契约</h2>
          <p className="m-0 mb-4 text-sm leading-relaxed text-zinc-400">
            每次协作都携带任务 ID、执行方、能力类型与幂等键，状态可恢复、结果可审计。
          </p>
          <pre className="m-0 overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-4">
            <code className="font-mono text-xs text-teal-400">{contract}</code>
          </pre>
        </section>

        <footer className="border-t border-zinc-800 pt-5 text-xs text-zinc-500">
          Vite + React + TypeScript + Tailwind · 任务闭环验证站点
        </footer>
      </div>
    </main>
  )
}

export default App
