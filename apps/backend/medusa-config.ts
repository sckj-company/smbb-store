import { loadEnv, defineConfig } from '@medusajs/framework/utils'
import { smbbAdminBranding } from "./src/admin/branding"

loadEnv(process.env.NODE_ENV || 'development', process.cwd())

module.exports = defineConfig({
  admin: {
    path: "/app",
    // Return only the extra plugin. The admin bundler merges this with its
    // base Vite config via `mergeConfig(base, options.vite(base))`, which
    // concatenates `plugins`. Spreading `config` and re-adding
    // `config.plugins` would duplicate every base plugin (including
    // `@vitejs/plugin-react`), injecting the React Refresh footer twice and
    // breaking the admin with "RefreshRuntime has already been declared".
    vite: () => ({
      plugins: [smbbAdminBranding()],
    }),
  },
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    http: {
      storeCors: process.env.STORE_CORS!,
      adminCors: process.env.ADMIN_CORS!,
      authCors: process.env.AUTH_CORS!,
      jwtSecret: process.env.JWT_SECRET,
      cookieSecret: process.env.COOKIE_SECRET,
    },
    databaseDriverOptions: process.env.NODE_ENV === 'production' ? {
      connection: {
        ssl: false,
      },
    } : undefined,
  },
  modules: [
    {
      resolve: "./src/modules/service-request",
    },
    {
      resolve: "@medusajs/medusa/notification",
      options: {
        providers: [
          {
            resolve: "@medusajs/medusa/notification-local",
            id: "local",
            options: {
              name: "Local Notification Provider",
              channels: ["feed"],
            },
          },
        ],
      },
    },
  ],

  plugins: [
    {
      resolve: 'medusa-plugin-access',
      options: {}
    }
  ]
})