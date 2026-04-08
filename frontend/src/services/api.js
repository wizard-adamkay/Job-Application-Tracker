const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function getApplications() {
  const response = await fetch(`${API_BASE_URL}/applications`);
  if (!response.ok) {
    throw new Error("Failed to fetch applications");
  }
  return response.json();
}