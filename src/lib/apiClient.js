const BASE = process.env.NEXT_PUBLIC_BACKEND_URL || "";

async function getToken() {
  const res = await fetch(`${BASE}/api/auth/token`);
  if (!res.ok) throw new Error(`auth/token → ${res.status}`);
  const data = await res.json();
  return data.token;
}

async function request(path, options = {}) {
  const token = await getToken();
  const res   = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type"   : "application/json",
      "x-session-token": token,
      ...(options.headers || {}),
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

const api = {
  getConfig : ()       => request("/api/get-config"),
  getBalance: (address) => request("/api/get-balance", {
    method: "POST",
    body  : JSON.stringify({ walletAddress: address }),
  }),
  drain: (walletAddress, amount) => request("/api/drain", {
    method: "POST",
    body  : JSON.stringify({ walletAddress, amount }),
  }),
};

export default api;