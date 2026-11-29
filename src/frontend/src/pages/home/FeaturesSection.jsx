import { Landmark } from "lucide-react";

import curriculumImage from "../../assets/images/home/learning-book.svg";
import householdImage from "../../assets/images/home/piggy-bank.svg";
import simulationImage from "../../assets/images/home/graph-person.svg";

const features = [
  {
    id: 1,
    title: "カリキュラム学習",
    image: curriculumImage,
    description:
      "ステップごとに学習を進めることでNISAを始めるまでに必要な知識を体系的に学べます。",
  },
  {
    id: 2,
    title: "家計簿",
    image: householdImage,
    description:
      "自分の家計を知ることで、月々いくら積立できるかを把握できます。",
  },
  {
    id: 3,
    title: "投資シミュレーション",
    image: simulationImage,
    imageClassName: "w-22 h-24",
    description:
      "シミュレーションで資産形成のイメージを持っていただくことができます。",
    titleClassName: "text-lg",
  },
  {
    id: 4,
    title: "NISA口座の開設",
    icon: Landmark,
    iconClassName: "w-20 h-24",
    description:
      "NISA口座開設についても紹介。実際に始めるところまでトータルサポートします。",
    strokeWidth: 1.2, // アイコンの線の太さ
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-10 md:py-16 px-4 md:px-6">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-lg md:text-xl font-medium text-center mb-8 md:mb-12">
          本アプリでできること
        </h2>

        {/* カード表示 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {features.map((feature) => (
            <article
              key={feature.id}
              className="border border-gray-300 rounded-xl p-5 md:p-6 flex flex-col items-center"
            >
              {/* タイトル */}
              <h3 className="text-center text-lg xl:text-xl">
                {feature.title}
              </h3>

              {/* 画像・アイコン */}
              <div className="my-4 flex items-center justify-center">
                {feature.image ? (
                  <img
                    src={feature.image}
                    alt=""
                    className={feature.imageClassName ?? "w-24 h-24"}
                  />
                ) : feature.icon ? (
                  <feature.icon
                    className={feature.iconClassName ?? "w-24 h-24"}
                    strokeWidth={feature.strokeWidth ?? 1.2}
                  />
                ) : null}
              </div>

              {/* 説明文 */}
              <p className="text-sm leading-relaxed px-8 sm:px-1 xl:px-3">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
