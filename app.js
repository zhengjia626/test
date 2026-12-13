// 静态骨架阶段：仅演示页面交互，不访问任何后端。
// P2-b 阶段可替换为对控制 API /health 的真实探测。

(function () {
  var statusEl = document.getElementById("api-status");
  if (!statusEl) return;

  var started = new Date();
  statusEl.textContent = "静态就绪";
  statusEl.title = "页面加载于 " + started.toLocaleString("zh-CN");

  // 预留：通过同源代理探测 http://127.0.0.1:8765/health
  // fetch("/api/health").then(function (r) { return r.json(); })...
})();
