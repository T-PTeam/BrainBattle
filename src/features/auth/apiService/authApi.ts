const BASE_URL =
  (import.meta.env.VITE_API_URL as string | undefined) ??
  'http://localhost:4000';
const TOKEN_KEY = 'brainbattle-jwt';

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
      ...options?.headers,
    },
    ...options,
  });

  const data = (await res.json()) as T & { error?: string };
  if (!res.ok) {
    throw new Error((data as { error?: string }).error ?? 'serverError');
  }
  return data;
}

export interface ApiUser {
  token: string;
  userId: number;
  login: string;
  nickname: string | null;
}

export async function apiRegister(
  login: string,
  password: string,
  nickname?: string,
): Promise<ApiUser> {
  const data = await apiFetch<ApiUser>('/api/v1/register', {
    method: 'POST',
    body: JSON.stringify({ login, password, nickname }),
  });
  setToken(data.token);
  return data;
}

export async function apiLogin(
  login: string,
  password: string,
): Promise<ApiUser> {
  const data = await apiFetch<ApiUser>('/api/v1/login', {
    method: 'POST',
    body: JSON.stringify({ login, password }),
  });
  setToken(data.token);
  return data;
}

export async function apiDeleteAccount(): Promise<void> {
  await apiFetch<{ deleted: boolean }>('/api/v1/account', {
    method: 'DELETE',
  });
  clearToken();
}

export interface VerifyResult {
  verified?: boolean;
  alreadyProcessed?: boolean;
  coins: number;
}

export async function apiVerifyPurchase(
  transactionId: string,
  productId: string,
): Promise<VerifyResult> {
  return apiFetch<VerifyResult>('/api/v1/purchases/verify', {
    method: 'POST',
    body: JSON.stringify({ transactionId, productId }),
  });
}
