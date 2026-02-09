import { z } from "zod";

export const ServiceSchema = z.object({
  id: z.union([z.string(),z.number()]),
  title: z.string(),
  description: z.string().optional(),
  price: z.number().optional(),
});

export const ServicesListSchema = z.array(ServiceSchema);


//1 schema clair, simple et defendable. 

