export async function fetchGovernanceSummary() {
  const res = await fetch(`${import.meta.env.VITE_API_BASE}/api/governance/summary`);
  return res.json();
}

export async function fetchGovernanceTrends(days = 30) {
  const res = await fetch(`${import.meta.env.VITE_API_BASE}/api/governance/trends?days=${days}`);
  return res.json();
}

export async function fetchGovernanceEvents() {
  const res = await fetch(`${import.meta.env.VITE_API_BASE}/api/governance/events`);
  return res.json();
}