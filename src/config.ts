/**
 * Runtime configuration, supplied through Vite env variables (.env.production / .env.local).
 * Hosted production builds require Entra ID; the explicit "share" build is offline.
 */
const env = import.meta.env;

export const config = {
  entraClientId: (env.VITE_ENTRA_CLIENT_ID as string | undefined) ?? '',
  entraTenantId: (env.VITE_ENTRA_TENANT_ID as string | undefined) ?? '',
};

export const authEnabled = env.MODE !== 'share' && (env.PROD || Boolean(config.entraClientId));
