import type { paths } from "codewalk-api";
import createClient from "openapi-fetch";

export const api = createClient<paths>({ baseUrl: import.meta.env.VITE_API_URL });
