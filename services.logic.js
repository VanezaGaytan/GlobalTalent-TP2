import { fetchServices, fetchServiceById } from "./services.api";
import { ServicesListSchema, ServiceSchema } from "./services.schema";
import {services as localServices} from "./services.data"; 

export async function getAllServices() {
  const data = await fetchServices();

  const result = ServicesListSchema.safeParse(data);

  if (!result.success) {
    console.warn("API invalide, fallback local");
    return localServices; // ⬅️ fallback UI
  }

  return result.data;
}

export async function getServiceById(id) {
  const data = await fetchServiceById(id);

  const result = ServiceSchema.safeParse(data);

  if (!result.success) {
    console.warn("Zod validation failed (service detail)", result.error);
    return null;
  }

  return result.data;
}

