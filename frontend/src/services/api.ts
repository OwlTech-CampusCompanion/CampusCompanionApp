
import * as SecureStore from "expo-secure-store";

const API_BASE_URL = "http://192.168.1.109:8080";

export type AuthResponse = {
  token: string;
  user: {
    id: string;
    fullName: string;
    email: string;
    role: string;
  };
};

export type DiningLocation = {
  id: string;
  name: string;
  buildingId: string | null;
  buildingName: string | null;
  latitude: number | null;
  longitude: number | null;
  imageUrl: string | null;
  hours: {
    [day: string]: string[][];
  };
};

export type MenuItem = {
  id: string;
  name: string;
  category: string;
  mealPeriod: string;
  date: string;
};

export type ShuttleStop = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  order: number;
};

export type ShuttleRoute = {
  id: string;
  slug: string;
  name: string;
  color: string;
  hours: {
    [day: string]: string[][];
  };
  path: number[][];
  stops: ShuttleStop[];
};

export async function loginUser(
  email: string,
  password: string
): Promise<AuthResponse> {
  return apiRequest<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  // Retrieve the JWT saved during login
  const token = await SecureStore.getItemAsync("authToken");

  // Prepare request headers
  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");

  // Attach JWT when available
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `API error ${response.status}: ${errorText}`
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export async function getDiningLocations(): Promise<DiningLocation[]> {
  return apiRequest<DiningLocation[]>("/api/dining");
}

export async function getDiningMenu(
  locationId: string,
  date?: string
): Promise<MenuItem[]> {
  const query = date ? `?date=${encodeURIComponent(date)}` : "";

  return apiRequest<MenuItem[]>(
    `/api/dining/${locationId}/menu${query}`
  );
}

export async function getShuttleRoutes(): Promise<ShuttleRoute[]> {
  return apiRequest<ShuttleRoute[]>("/api/shuttle/routes");
}
