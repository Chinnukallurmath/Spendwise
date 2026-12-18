const API_BASE_URL = "http://127.0.0.1:8000/api";

export function getToken() {
  return localStorage.getItem("spendwise_token");
}

export function setToken(token) {
  if (token) {
    localStorage.setItem("spendwise_token", token);
  } else {
    localStorage.removeItem("spendwise_token");
  }
}

export function formatCurrency(amount, currency = "INR", locale = "en-IN") {
  const numeric = Number(amount);
  const safeValue = Number.isFinite(numeric) ? numeric : 0;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(safeValue);
}

export async function apiRequest(endpoint, { method = "GET", body, params } = {}) {
  const url = new URL(`${API_BASE_URL}${endpoint}`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.append(key, value);
      }
    });
  }

  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const response = await fetch(url.toString(), {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.detail || `Request failed with status ${response.status}`);
  }
  return data;
}

export const authApi = {
  register: (payload) => apiRequest("/auth/register", { method: "POST", body: payload }),
  login: (payload) => apiRequest("/auth/login", { method: "POST", body: payload }),
  me: () => apiRequest("/auth/me"),
};

export const dataApi = {
  getTransactions: (params) => apiRequest("/transactions", { params }),
  createTransaction: (payload) =>
    apiRequest("/transactions", { method: "POST", body: payload }),
  deleteTransaction: (id) =>
    apiRequest(`/transactions/${id}`, { method: "DELETE" }),
  getBudgets: (params) => apiRequest("/budgets", { params }),
  createBudget: (payload) => apiRequest("/budgets", { method: "POST", body: payload }),
  deleteBudget: (id) => apiRequest(`/budgets/${id}`, { method: "DELETE" }),
};

export const monthlyHistory = [
  { month: "Jul", income: 0, expense: 0 },
  { month: "Aug", income: 0, expense: 0 },
  { month: "Sep", income: 0, expense: 0 },
  { month: "Oct", income: 0, expense: 0 },
  { month: "Nov", income: 0, expense: 0 },
  { month: "Dec", income: 0, expense: 0 },
];