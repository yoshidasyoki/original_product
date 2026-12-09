import request from "./fetchClient";

import type {
  PastSimulationRequest,
  PastSimulationResponse,
} from "../types/investment";

export async function simulatePastInvestment(
  productId: number,
  form: PastSimulationRequest,
): Promise<PastSimulationResponse> {
  const response = await request<Promise<{ data: PastSimulationResponse }>>(
    `/api/investment/products/${productId}/past-simulations`,
    "POST",
    form,
  );

  return response.data;
}
