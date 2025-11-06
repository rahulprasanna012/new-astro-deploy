import Cookies from "js-cookie";

export function isLoggedIn() {
  return Boolean(Cookies.get("token"));
}

export function getAuthHeaders() {
  const token = Cookies.get("token");
  // Send Authorization so it works even if server doesn’t read cookies
  return token ? { Authorization: `Bearer ${token}` } : {};
}
