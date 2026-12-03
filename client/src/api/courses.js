const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function request(path) {
  const response = await fetch(`${API_URL}${path}`);

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const error = new Error(body.message || "Something went wrong");
    error.status = response.status;
    throw error;
  }

  return response.json();
}

export function getCourses() {
  return request("/courses");
}

export function getCourse(id) {
  return request(`/courses/${id}`);
}