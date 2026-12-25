import request from "./fetchClient";
import type { InvestmentProduct } from "../types/investment";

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

export async function getInvestmentProducts(
  name?: string,
): Promise<InvestmentProduct[]> {
  const params = new URLSearchParams();

  if (name !== undefined) {
    params.set("name", name);
  }

  const query = params.toString();
  const response = await request<{ data: InvestmentProduct[] }>(
    `/api/investment/products${query ? `?${query}` : ""}`,
    "GET",
  );

  return response.data;
}
