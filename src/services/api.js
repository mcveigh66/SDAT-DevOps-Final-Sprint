const API_URL = "http://localhost:8080/api";

export async function getFlights() {
  const response = await fetch(`${API_URL}/flights`);

  if (!response.ok) {
    throw new Error("Could not load flights");
  }

  return response.json();
}