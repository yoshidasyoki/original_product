import { useState, useRef, useEffect } from "react";
import type { SubmitEvent } from "react";

import type {
  PastSimulationForm as PastSimulationFormType,
  PastSimulationResponse,
} from "../../../types/investment";
import { getInvestmentProducts } from "../../../api/investment";
import { simulatePastInvestment } from "../../../api/investment";
import { ApiError } from "../../../api/ApiError";
import PastSimulationForm from "./PastSimulationForm";
import PastSimulationResult from "./PastSimulationResult";

const PRODUCT_NAME = "sp500tr";

export default function PastSimulationSection() {
  const resultRef = useRef<HTMLDivElement>(null);
  const [productId, setProductId] = useState<number | null>(null);
  const [form, setForm] = useState({
    monthlyAmount: 30000,
    startYear: 2020,
    startMonth: 1,
    endYear: 2026,
    endMonth: 12,
  });

  const [result, setResult] = useState<PastSimulationResponse | null>(null);
  const [executedForm, setExecutedForm] =
    useState<PastSimulationFormType | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  // S&P500(トータルリターン)の登録idを取得
  useEffect(() => {
    async function fetchProduct() {
      const products = await getInvestmentProducts(PRODUCT_NAME);
      setProductId(products[0].id);
    }

    fetchProduct();
  }, []);

  // シミュレーション結果が表示されたらスクロール
  useEffect(() => {
    if (!result) return;

    resultRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [result]);

  // 入力値の変更を反映
  function handleChange(name: keyof PastSimulationFormType, value: number) {
    setForm((prev) => {
      const newForm = { ...prev };
      newForm[name] = value;
      return newForm;
    });
  }

  // シミュレーションの実行
  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (isLoading || productId === null) return;

    setError("");
    setErrors({});

    const startDate = `${form.startYear}-${String(form.startMonth).padStart(2, "0")}`;
    const endDate = `${form.endYear}-${String(form.endMonth).padStart(2, "0")}`;

    if (startDate > endDate) {
      setError("積立終了年月は開始年月以降にしてください。");
      return;
    }

    setIsLoading(true);

    try {
      const data = await simulatePastInvestment(productId, {
        startMonth: startDate,
        endMonth: endDate,
        monthlyAmount: form.monthlyAmount,
        currency: "JPY",
      });

      setResult(data);
      setExecutedForm({ ...form });
    } catch (error) {
      console.error(error);
      if (
        error instanceof ApiError &&
        error.response.status === 422 &&
        error.response.errors
      ) {
        setErrors(error.response.errors);
      } else if (error instanceof ApiError && error.response.status === 429) {
        setError("上限回数に達しました。時間をおいてから再度お試しください。");
      } else {
        setError("シミュレーションに失敗しました。");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="space-y-6">
      <h2 className="text-lg font-bold">
        <span className="mb-1 block text-xs font-normal text-gray-500">
          SIMULATION 02
        </span>
        過去の株価から投資リスクを体感しよう
      </h2>

      <p className="text-sm leading-relaxed">
        実際の投資では、シミュレーションのように
        順調に資産が増えていくとは限りません。
        景気の悪化や金融危機などによって、 資産が大きく減少することもあります。
        <br />
        ここでは、過去の株価データ（S&P500）を用いて、
        特定の期間に積立投資を続けていた場合の
        資産の推移をシミュレーションします。
        <br />
        暴落を含む期間など、さまざまな条件で
        シミュレーションを行ってみましょう。
      </p>

      <p className="text-xs text-gray-500">
        ※ 過去の運用実績は将来の運用成果を保証するものではありません。
      </p>

      <PastSimulationForm
        form={form}
        onChange={handleChange}
        onSubmit={handleSubmit}
        isLoading={isLoading}
        errors={errors}
      />

      {error && (
        <p role="alert" className="text-sm text-red-600 text-center">
          {error}
        </p>
      )}

      {result && executedForm && (
        <div ref={resultRef} className="scroll-mt-24">
          <PastSimulationResult result={result} form={executedForm} />
        </div>
      )}
    </section>
  );
}
