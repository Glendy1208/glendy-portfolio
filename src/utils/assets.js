const BASE_URL = import.meta.env.BASE_URL;

export function asset(path) {
  return `${BASE_URL.replace(/\/?$/, "/")}${path.replace(/^\/+/, "")}`;
}