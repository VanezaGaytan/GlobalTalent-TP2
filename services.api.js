// appels reseau only


export async function fetchServices() {
  const response = await fetch(
    "https://dummyjson.com/products?limit=6"
  );

  if (!response.ok) {
    throw new Error("Error loading services");
  }

  const data = await response.json();
  return data.products;
}

export async function fetchServiceById(id) {
  const response = await fetch(
    `https://dummyjson.com/products/${id}`
  );

  if (!response.ok) {
    throw new Error("Service not found");
  }

  const data = await response.json();
  return data;
}
