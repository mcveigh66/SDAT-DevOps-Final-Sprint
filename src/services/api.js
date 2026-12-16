const API_URL = "http://localhost:8080/api";

export async function getFlights() {
  const response = await fetch(`${API_URL}/flights`);

  if (!response.ok) {
    throw new Error("Could not load flights");
  }

  return response.json();
}

export async function getAirlines() {
  const response = await fetch(`${API_URL}/airlines`);

  if (!response.ok) {
    throw new Error("Could not load airlines");
  }

  return response.json();
}

export async function getAircraft() {
  const response = await fetch(`${API_URL}/aircraft`);

  if (!response.ok) {
    throw new Error("Could not load aircraft");
  }

  return response.json();
}

export async function getAirports() {
  const response = await fetch(`${API_URL}/airports`);

  if (!response.ok) {
    throw new Error("Could not load airports");
  }

  return response.json();
}

export async function getGates() {
  const response = await fetch(`${API_URL}/gates`);

  if (!response.ok) {
    throw new Error("Could not load gates");
  }

  return response.json();
}

export async function addFlight(flight) {
  const response = await fetch(`${API_URL}/flights`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(flight),
  });

  if (!response.ok) {
    throw new Error("Could not add flight");
  }

  return response.json();
}

export async function updateFlight(id, flight) {
  const response = await fetch(`${API_URL}/flights/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(flight),
  });

  if (!response.ok) {
    throw new Error("Could not update flight");
  }

  return response.json();
}

export async function deleteFlight(id) {
  const response = await fetch(`${API_URL}/flights/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Could not delete flight");
  }
}
