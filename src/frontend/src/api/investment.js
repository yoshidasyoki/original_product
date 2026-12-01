import request from "./fetchClient";

export async function simulatePastInvestment(productId, form) {
  const response = await request(
    `/api/investment/products/${productId}/past-simulations`,
    "POST",
    form,
  );

  return response.data;
}
