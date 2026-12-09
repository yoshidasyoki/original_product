import { Search } from "lucide-react";

import worryImage from "../../assets/images/home/worry-person.svg";

export default function HeroSection() {
  const worries = [
    "NISAに興味があるけど始め方が分からない...",
    "調べることが多くて挫折してしまった",
    "損したら怖い！と一歩踏み出せない",
  ];

  return (
    <section className="px-4 pt-10 pb-8 md:pt-16">
      {/* メインタイトル */}
      <h1 className="text-center text-2xl md:text-3xl font-bold leading-relaxed">
        あなたの
        <span className="text-theme-700">NISA</span>
        <br className="md:hidden" />
        デビューを一括サポート！
      </h1>

      {/* 悩み紹介ボックス */}
      <div className="w-full max-w-4xl mx-auto mt-8 md:mt-14 border border-theme-700 rounded-3xl px-5 py-6 md:px-16 md:py-10">
        <h2 className="text-center text-lg md:text-xl font-bold">
          こんな悩みはありませんか？
        </h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-20 mt-6 md:mt-10">
          {/* 悩み一覧 */}
          <ul className="space-y-4">
            {worries.map((worry, index) => (
              <li
                key={index}
                className="flex items-center gap-3 md:gap-4 text-sm md:text-base"
              >
                <Search size={18} className="shrink-0" />
                <span>{worry}</span>
              </li>
            ))}
          </ul>

          {/* イラスト */}
          <img
            src={worryImage}
            alt=""
            className="w-24 md:w-32 h-auto shrink-0"
          />
        </div>
      </div>

      {/* サブタイトル */}
      <h2 className="mt-12 md:mt-20 text-center text-xl md:text-2xl font-bold leading-relaxed">
        そんなあなたを「
        <span className="text-theme-700">tsumi</span>
        」が
        <br className="md:hidden" />
        手助けします！
      </h2>
    </section>
  );
}
