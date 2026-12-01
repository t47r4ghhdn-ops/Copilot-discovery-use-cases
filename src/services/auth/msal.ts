import { PublicClientApplication } from '@azure/msal-browser';
import type { AccountInfo } from '@azure/msal-browser';
import { config } from '../../config';

let msal: PublicClientApplication | null = null;

function client(): PublicClientApplication {
  if (!msal) {
    msal = new PublicClientApplication({
      auth: {
        clientId: config.entraClientId,
        authority: `https://login.microsoftonline.com/${config.entraTenantId}`,
        redirectUri: window.location.origin,
        postLogoutRedirectUri: window.location.origin,
      },
      cache: { cacheLocation: 'localStorage' },
    });
  }
  return msal;
}

/** Initialises MSAL and completes a pending redirect sign-in. Returns the signed-in account, if any. */
export async function initAuth(): Promise<AccountInfo | null> {
  const app = client();
  await app.initialize();
  const result = await app.handleRedirectPromise();
  const account = result?.account ?? app.getActiveAccount() ?? app.getAllAccounts()[0] ?? null;
  if (account) app.setActiveAccount(account);
  return account;
}

export function signIn(): Promise<void> {
  return client().loginRedirect({ scopes: ['openid', 'profile'], prompt: 'select_account' });
}

export function signOut(): Promise<void> {
  return client().logoutRedirect();
}

export function activeAccount(): AccountInfo | null {
  return client().getActiveAccount();
}

