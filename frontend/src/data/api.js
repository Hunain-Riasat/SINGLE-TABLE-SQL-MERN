const BASE = "/api/students";

async function request(url, opts = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...opts,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

export const api = {
  getAll:       ()           => request(`${BASE}`),
  getOne:       (id)         => request(`${BASE}/${id}`),
  insert:       (body)       => request(`${BASE}`, { method: "POST", body: JSON.stringify(body) }),
  update:       (id, body)   => request(`${BASE}/${id}`, { method: "PUT", body: JSON.stringify(body) }),
  runQuery:     (qid, params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`${BASE}/queries/${qid}${qs ? "?" + qs : ""}`);
  },
  healthCheck:  ()           => request("/api/health"),
};
