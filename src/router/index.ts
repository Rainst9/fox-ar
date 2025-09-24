import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  // 单页应用，目前没有路由需求，提供根路径占位以避免告警
  routes: [{ path: "/", component: { template: "<div />" } }],
});

export default router;
