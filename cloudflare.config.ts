import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'xaostech-chat',
    compatibilityDate: '2025-12-31',
    compatibilityFlags: ['nodejs_compat', 'disable_nodejs_process_v2'],
    domains: ['chat.xaostech.io'],
    env: {
      SESSIONS_KV: bindings.kv({ id: process.env.KV_SESSIONS_ID }),
      AI: bindings.ai(),
      ENABLE_WEBSOCKET: bindings.text('true'),
    },
  },
});
