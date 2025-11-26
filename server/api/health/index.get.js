// server/api/health/index.get.js
/**
 * 基礎健康檢查
 * 路由：GET /api/health
 * 用途：Load Balancer、監控系統、K8s Liveness Probe
 */
export default defineEventHandler(() => {
  return {
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    node: process.version,
    memory: {
      used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
      total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
      unit: 'MB',
    },
  }
})
