#!/usr/bin/env bash
# 侦火驰援 Slidev 演示文稿 · 本地部署脚本
# 用法: ./deploy.sh [start|stop|restart|status|dev]
set -euo pipefail
cd "$(dirname "$0")"

PORT="${PORT:-5000}"
PIDFILE=".serve.pid"
LOGFILE=".serve.log"

build() {
  if [ ! -d node_modules ]; then
    echo "==> 安装依赖 (npmmirror)"
    PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci
  fi
  if [ ! -f dist/index.html ] || [ "${FORCE_BUILD:-0}" = "1" ]; then
    echo "==> 构建静态站点"
    npm run build:graphic
  fi
}

stop_server() {
  if [ -f "$PIDFILE" ] && kill -0 "$(cat "$PIDFILE")" 2>/dev/null; then
    kill "$(cat "$PIDFILE")" || true
    echo "==> 已停止 (pid $(cat "$PIDFILE"))"
  fi
  rm -f "$PIDFILE"
}

start_server() {
  build
  stop_server
  echo "==> 启动静态服务器 :$PORT"
  nohup python3 -m http.server "$PORT" --bind 0.0.0.0 --directory dist >"$LOGFILE" 2>&1 &
  echo $! >"$PIDFILE"
  sleep 1
  curl -fsS -o /dev/null "http://127.0.0.1:$PORT/" && echo "==> 就绪: http://localhost:$PORT/"
}

case "${1:-start}" in
  start)   start_server ;;
  stop)    stop_server ;;
  restart) stop_server; start_server ;;
  status)
    if [ -f "$PIDFILE" ] && kill -0 "$(cat "$PIDFILE")" 2>/dev/null; then
      echo "running (pid $(cat "$PIDFILE")) on :$PORT"
    else
      echo "stopped"
    fi ;;
  dev)
    stop_server
    echo "==> 开发模式（热更新，占用内存较高）: http://localhost:$PORT/"
    exec npm run dev:graphic ;;
  *)
    echo "用法: $0 [start|stop|restart|status|dev]" >&2
    exit 1 ;;
esac
