const chartItems = [
  {
    id: 1,
    title: "通常の証券口座",
    profit: "8万円",
    hasTax: true,
  },
  {
    id: 2,
    title: "NISA口座",
    profit: "10万円！",
    hasTax: false,
  },
];


type DonutChartProps = {
  title: string;
  profit: string;
  hasTax: boolean;
};
function DonutChart({ title, profit, hasTax }: DonutChartProps) {
  const radius = 105;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="flex flex-col items-center px-2 md:px-4">
      <h4 className="text-sm md:text-base font-medium mb-4">{title}</h4>

      <svg
        viewBox="0 0 400 320"
        className="w-full max-w-[400px] h-auto"
        role="img"
      >
        {/* グラフの背景 */}
        <circle
          cx="200"
          cy="160"
          r={radius}
          fill="none"
          stroke="#D9D9D9"
          strokeWidth="70"
        />

        {/* 手元に残る利益 */}
        <circle
          cx="200"
          cy="160"
          r={radius}
          fill="none"
          stroke="#32CB91"
          strokeWidth="70"
          strokeDasharray={
            hasTax ? `${circumference * 0.8} ${circumference * 0.2}` : undefined
          }
          transform="rotate(-90 200 160)"
        />

        {/* 税金部分の境界線と引き出し線 */}
        {hasTax && (
          <>
            {/* 上側の境界線 */}
            <line
              x1="200"
              y1="20"
              x2="200"
              y2="90"
              stroke="white"
              strokeWidth="3"
            />

            {/* 左側の境界線 */}
            <line
              x1="66.85"
              y1="116.74"
              x2="133.43"
              y2="138.37"
              stroke="white"
              strokeWidth="3"
            />

            {/* 税金の引き出し線 */}
            <polyline
              points="12,45 82,45 120,80"
              fill="none"
              stroke="#A3A3A3"
              strokeWidth="1.5"
            />

            <text x="18" y="37" fontSize="11" fill="#808080">
              税金：2万円
            </text>
          </>
        )}

        {/* グラフ中央のラベル */}
        <text x="200" y="140" textAnchor="middle" fontSize="11" fill="#808080">
          手元に残る利益
        </text>

        {/* グラフ中央の利益額 */}
        <text
          x="200"
          y="180"
          textAnchor="middle"
          fontSize="26"
          fontWeight="bold"
          fill="#525252"
        >
          {profit}
        </text>
      </svg>
    </div>
  );
}

export default function NisaProfitChart() {
  return (
    <div className="mt-10 mb-10">
      <h3 className="text-center font-medium mb-8">
        例：10万円の利益が出た場合
      </h3>

      <div
        className="
          grid grid-cols-1 sm:grid-cols-2
          divide-y sm:divide-y-0 sm:divide-x
          divide-gray-300
        "
      >
        {chartItems.map((item) => (
          <div key={item.id} className="py-6 sm:py-2">
            <DonutChart
              title={item.title}
              profit={item.profit}
              hasTax={item.hasTax}
            />
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-center text-gray-500">
        ※ 税率を約20%として簡略化した例です。
      </p>
    </div>
  );
}
