import {
  Building2,
  Landmark,
  Smartphone,
  Info,
  Check,
  Minus,
} from "lucide-react";

import NisaTaxComparison from "../../components/NisaProfitChart";

const institutions = [
  {
    id: 1,
    title: "店舗型の証券会社",
    icon: Building2,
    description: "専門家に相談しながら始めたい人",
    merit: "対面で相談できる",
    demerit: "手数料が高い場合がある",
  },
  {
    id: 2,
    title: "銀行",
    icon: Landmark,
    description: "身近な金融機関で始めたい人",
    merit: "普段利用している銀行で相談できる",
    demerit: "商品の選択肢が限られる場合がある",
  },
  {
    id: 3,
    title: "ネット証券",
    icon: Smartphone,
    description: "自分のペースで投資を始めたい人",
    merit: "手数料が比較的低く、商品も豊富",
    demerit: "基本的に自分で投資判断を行う",
  },
];

export default function AccountSection() {
  return (
    <section>
      <h2 className="text-xl font-bold mb-6">① NISA口座の開設</h2>

      <h3 className="text-lg font-bold mb-3">NISA口座とは？</h3>

      <p className="leading-relaxed">
        NISA口座とは、投資で得られた利益を非課税にできる専用の口座です。
        NISAを利用するには、証券会社や銀行などで口座を開設する必要があります。
      </p>

      {/* STEP01と共通の円グラフ */}
      <div className="my-10">
        <NisaTaxComparison />
      </div>

      {/* 注意事項 */}
      <div className="max-w-md mx-auto border border-gray-300 rounded-lg px-6 py-4 mb-10">
        <h4 className="flex items-center gap-2 font-medium mb-3">
          <Info size={16} className="text-blue-500" />
          知っておきたいこと
        </h4>

        <ul className="list-disc pl-5 text-sm space-y-1 leading-relaxed">
          <li>NISAは利益を保証する制度ではありません。</li>
          <li>NISA口座は1人につき1口座が原則です。</li>
        </ul>
      </div>

      <h3 className="text-lg font-bold mb-3">NISA口座はどこで開設する？</h3>

      <p className="leading-relaxed mb-8">
        金融機関によって、取り扱う商品や手数料、 サポート体制が異なります。
      </p>

      {/* 金融機関の比較 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {institutions.map((institution) => {
          const Icon = institution.icon;

          return (
            <div
              key={institution.id}
              className="flex flex-col items-center border border-gray-300 rounded-xl px-4 py-6"
            >
              <h4 className="font-medium text-center">{institution.title}</h4>

              <Icon
                size={48}
                strokeWidth={1.5}
                className="text-theme-700 my-6"
                aria-hidden="true"
              />

              <p className="text-sm text-center mb-4">
                {institution.description}
              </p>

              <div className="w-full space-y-2 text-xs">
                <div className="flex items-start gap-2">
                  <Check size={15} className="text-theme-700 shrink-0" />
                  <span>{institution.merit}</span>
                </div>

                <div className="flex items-start gap-2">
                  <Minus size={15} className="text-gray-400 shrink-0" />
                  <span>{institution.demerit}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-sm text-center leading-relaxed mt-8">
        購入したい商品・手数料・サポート体制を比較し、
        自分に合った金融機関を選びましょう。
      </p>
    </section>
  );
}
