import { useState, useRef, useEffect } from "react";
import type { SubmitEvent } from "react";

import type {
  PastSimulationForm as PastSimulationFormType,
  InvestmentProduct,
  PastSimulationResponse,
} from "../../../../types/investment";
import { getInvestmentProducts } from "../../../../api/investment";
import { simulatePastInvestment } from "../../../../api/investment";
import { ApiError } from "../../../../api/ApiError";
import { fitPeriod } from "./investmentProduct";
import PastSimulationForm from "./PastSimulationForm";
import PastSimulationResult from "./PastSimulationResult";

export default function PastSimulationSection() {
  const resultRef = useRef<HTMLDivElement>(null);
  const [products, setProducts] = useState<InvestmentProduct[]>([]);
  const [product, setProduct] = useState<InvestmentProduct | null>(null);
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

  // ファンド一覧の取得
  useEffect(() => {
    let active = true;
    async function fetchProducts() {
      try {
        const items = await getInvestmentProducts();
        if (!active) return;
        const initial =
          items.find((item) => item.name === "sp500tr") ?? items[0];
        if (!initial) {
          setError("シミュレーション可能な投資ファンドがありません。");
          return;
        }
        setProducts(items);
        setProduct(initial);
        setForm((prev) => fitPeriod(prev, initial));
      } catch (error) {
        if (!active) return;
        console.error(error);
        setError("投資ファンドの情報を取得できませんでした。");
      }
    }

    fetchProducts();
    return () => {
      active = false;
    };
  }, []);

  // シミュレーション結果が表示されたらスクロール
  useEffect(() => {
    if (!result) return;

    resultRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [result]);

  // ファンドの変更
  function handleProductChange(next: InvestmentProduct) {
    setProduct(next);
    setForm((prev) => fitPeriod(prev, next));
    setResult(null);
    setError("");
    setErrors({});
  }

  // 入力値の変更を反映
  function handleChange(name: keyof PastSimulationFormType, value: number) {
    if (!product) return;
    setForm((prev) => fitPeriod({ ...prev, [name]: value }, product));
  }

  // シミュレーションの実行
  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (isLoading || !product) return;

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
      const data = await simulatePastInvestment(product.id, {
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
        ここでは、選択した投資ファンドの過去の価格データを用いて、
        特定の期間に積立投資を続けていた場合の
        資産の推移をシミュレーションします。
        <br />
        暴落を含む期間など、さまざまな条件で
        シミュレーションを行ってみましょう。
      </p>

      <div className="flex flex-col gap-1 text-xs text-gray-500">
        <p>※1 過去の運用実績は将来の運用成果を保証するものではありません。</p>
        <p>
          ※2
          海外の投資商品については過去の為替レートを用いて円換算しているため、運用結果には為替変動の影響も含まれます。
        </p>
        <p>※3 手数料についてはシミュレーションには含まれておりません。</p>
      </div>

      {product ? (
        <PastSimulationForm
          products={products}
          product={product}
          form={form}
          isLoading={isLoading}
          errors={errors}
          onProductChange={handleProductChange}
          onChange={handleChange}
          onSubmit={handleSubmit}
        />
      ) : (
        !error && (
          <p role="status" className="text-sm text-gray-500">
            投資ファンドを読み込んでいます…
          </p>
        )
      )}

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
