import { View } from "react-native";
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Line,
  Path,
  Rect,
  Stop,
  Text as SvgText,
} from "react-native-svg";

type IllustrationProps = {
  width?: number;
  height?: number;
};

const C = {
  ink: "#1E293B",
  inkSoft: "#475569",
  blue: "#2563EB",
  blueDark: "#1D4ED8",
  blueLight: "#DBEAFE",
  bluePale: "#EFF6FF",
  cream: "#FFFBEB",
  paper: "#FFFFFF",
  amber: "#FBBF24",
  amberPale: "#FEF3C7",
  green: "#22C55E",
  greenPale: "#DCFCE7",
  red: "#EF4444",
  redPale: "#FEE2E2",
  shadow: "#CBD5E1",
  lilac: "#C4B5FD",
};

const STROKE = 2.5;

function IllustrationFrame({
  children,
  width,
  height,
  accent = C.bluePale,
}: {
  children: React.ReactNode;
  width: number;
  height: number;
  accent?: string;
}) {
  return (
    <View className="items-center mb-6">
      <View
        className="rounded-[28px] border border-border/50 items-center justify-center overflow-hidden bg-card"
        style={{ width: width + 24, height: height + 32, paddingTop: 12 }}
      >
        <Svg
          width={width + 24}
          height={height + 20}
          viewBox={`0 0 ${width + 24} ${height + 20}`}
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <Circle cx={(width + 24) / 2} cy={(height + 20) / 2} r={width * 0.42} fill={accent} opacity={0.55} />
          <Circle cx={36} cy={28} r={8} fill={C.lilac} opacity={0.35} />
          <Circle cx={width - 8} cy={height - 10} r={6} fill={C.amber} opacity={0.4} />
        </Svg>
        {children}
      </View>
    </View>
  );
}

function PhoneShell({
  x,
  y,
  w = 132,
  h = 168,
  children,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  children?: React.ReactNode;
}) {
  return (
    <G>
      <Rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={22}
        fill={C.paper}
        stroke={C.ink}
        strokeWidth={STROKE}
      />
      <Rect x={x + w / 2 - 24} y={y + 10} width={48} height={6} rx={3} fill={C.shadow} />
      {children}
    </G>
  );
}

function CartoonSparkle({ x, y, size = 10 }: { x: number; y: number; size?: number }) {
  return (
    <Path
      d={`M${x} ${y - size} L${x + size * 0.28} ${y - size * 0.28} L${x + size} ${y} L${x + size * 0.28} ${y + size * 0.28} L${x} ${y + size} L${x - size * 0.28} ${y + size * 0.28} L${x - size} ${y} L${x - size * 0.28} ${y - size * 0.28} Z`}
      fill={C.amber}
      stroke={C.ink}
      strokeWidth={1.5}
    />
  );
}

/** Slide 1 — search a word and read the definition */
export function DictionaryIllustration({ width = 272, height = 210 }: IllustrationProps) {
  const phoneX = 70;
  const phoneY = 18;

  return (
    <IllustrationFrame width={width} height={height} accent={C.bluePale}>
      <Svg width={width} height={height} viewBox="0 0 272 210">
        <Ellipse cx="136" cy="196" rx="62" ry="8" fill={C.shadow} opacity={0.35} />

        <PhoneShell x={phoneX} y={phoneY}>
          <Rect x={phoneX + 12} y={phoneY + 28} width={108} height={28} rx={14} fill={C.bluePale} stroke={C.blue} strokeWidth={2} />
          <Circle cx={phoneX + 28} cy={phoneY + 42} r={7} fill="none" stroke={C.blue} strokeWidth={2} />
          <Line x1={phoneX + 34} y1={phoneY + 42} x2={phoneX + 40} y2={phoneY + 42} stroke={C.blue} strokeWidth={2} strokeLinecap="round" />
          <SvgText x={phoneX + 66} y={phoneY + 47} fill={C.blueDark} fontSize="13" fontWeight="700" textAnchor="middle">
            hello
          </SvgText>

          <Rect x={phoneX + 12} y={phoneY + 66} width={108} height={88} rx={12} fill={C.cream} stroke={C.ink} strokeWidth={2} />
          <SvgText x={phoneX + 24} y={phoneY + 86} fill={C.blueDark} fontSize="18" fontWeight="700">
            hello
          </SvgText>
          <Rect x={phoneX + 24} y={phoneY + 94} width={42} height={16} rx={8} fill={C.blueLight} />
          <SvgText x={phoneX + 45} y={phoneY + 106} fill={C.blueDark} fontSize="9" fontWeight="600" textAnchor="middle">
            noun
          </SvgText>
          <Line x1={phoneX + 24} y1={phoneY + 118} x2={phoneX + 108} y2={phoneY + 118} stroke={C.shadow} strokeWidth={3} strokeLinecap="round" />
          <Line x1={phoneX + 24} y1={phoneY + 128} x2={phoneX + 100} y2={phoneY + 128} stroke="#E2E8F0" strokeWidth={3} strokeLinecap="round" />
          <Line x1={phoneX + 24} y1={phoneY + 138} x2={phoneX + 92} y2={phoneY + 138} stroke="#E2E8F0" strokeWidth={3} strokeLinecap="round" />
        </PhoneShell>

        <G>
          <Circle cx="228" cy="58" r="26" fill={C.amberPale} stroke={C.ink} strokeWidth={STROKE} />
          <Circle cx="228" cy="58" r="15" fill="none" stroke={C.blueDark} strokeWidth={2.5} />
          <Line x1="245" y1="75" x2="258" y2="88" stroke={C.ink} strokeWidth={3.5} strokeLinecap="round" />
        </G>

        <G>
          <Path
            d="M24 118 Q18 138 24 158 L38 154 Q32 138 38 114 Z"
            fill={C.blueDark}
            stroke={C.ink}
            strokeWidth={STROKE}
            strokeLinejoin="round"
          />
          <Path
            d="M38 114 Q68 108 98 114 L98 154 Q68 160 38 154 Z"
            fill={C.cream}
            stroke={C.ink}
            strokeWidth={STROKE}
            strokeLinejoin="round"
          />
          <SvgText x="58" y="138" fill={C.blueDark} fontSize="11" fontWeight="700" textAnchor="middle">
            Aa
          </SvgText>
        </G>

        <CartoonSparkle x={248} y={130} size={9} />
        <CartoonSparkle x={18} y={72} size={7} />
      </Svg>
    </IllustrationFrame>
  );
}

/** Slide 2 — tap speaker to hear pronunciation */
export function PronunciationIllustration({ width = 272, height = 210 }: IllustrationProps) {
  const phoneX = 70;
  const phoneY = 18;

  return (
    <IllustrationFrame width={width} height={height} accent={C.greenPale}>
      <Svg width={width} height={height} viewBox="0 0 272 210">
        <Defs>
          <LinearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor={C.blue} stopOpacity="0.2" />
            <Stop offset="1" stopColor={C.blue} stopOpacity="1" />
          </LinearGradient>
        </Defs>

        <Ellipse cx="136" cy="196" rx="62" ry="8" fill={C.shadow} opacity={0.35} />

        <PhoneShell x={phoneX} y={phoneY}>
          <SvgText x={phoneX + 66} y={phoneY + 58} fill={C.ink} fontSize="26" fontWeight="700" textAnchor="middle">
            read
          </SvgText>
          <Rect x={phoneX + 36} y={phoneY + 66} width={60} height={20} rx={10} fill={C.bluePale} />
          <SvgText x={phoneX + 66} y={phoneY + 80} fill={C.inkSoft} fontSize="11" textAnchor="middle">
            /riːd/
          </SvgText>

          <Circle cx={phoneX + 66} cy={phoneY + 118} r={22} fill={C.blueLight} stroke={C.blueDark} strokeWidth={2} opacity={0.5} />
          <Circle cx={phoneX + 66} cy={phoneY + 118} r={16} fill={C.blue} stroke={C.ink} strokeWidth={STROKE} />
          <Path
            d={`M${phoneX + 60} ${phoneY + 110} L${phoneX + 60} ${phoneY + 126} L${phoneX + 64} ${phoneY + 126} L${phoneX + 72} ${phoneY + 134} L${phoneX + 72} ${phoneY + 102} L${phoneX + 64} ${phoneY + 110} Z`}
            fill={C.paper}
          />
          <Path
            d={`M${phoneX + 76} ${phoneY + 112} Q${phoneX + 84} ${phoneY + 118} ${phoneX + 84} ${phoneY + 118}`}
            fill="none"
            stroke={C.paper}
            strokeWidth={2.5}
            strokeLinecap="round"
          />
          <Path
            d={`M${phoneX + 80} ${phoneY + 108} Q${phoneX + 92} ${phoneY + 118} ${phoneX + 92} ${phoneY + 118} Q${phoneX + 92} ${phoneY + 118} ${phoneX + 80} ${phoneY + 128}`}
            fill="none"
            stroke={C.paper}
            strokeWidth={2.5}
            strokeLinecap="round"
            opacity={0.85}
          />
        </PhoneShell>

        <G>
          <Path
            d="M196 92 Q214 118 196 144"
            fill="none"
            stroke={C.blue}
            strokeWidth={3}
            strokeLinecap="round"
          />
          <Path
            d="M208 84 Q232 118 208 152"
            fill="none"
            stroke={C.blue}
            strokeWidth={3}
            strokeLinecap="round"
            opacity={0.55}
          />
          <Path
            d="M220 76 Q250 118 220 160"
            fill="none"
            stroke={C.blue}
            strokeWidth={3}
            strokeLinecap="round"
            opacity={0.3}
          />
        </G>

        <Rect x={28} y={48} width={44} height={22} rx={11} fill={C.greenPale} stroke={C.green} strokeWidth={2} />
        <SvgText x={50} y={63} fill="#15803D" fontSize="10" fontWeight="700" textAnchor="middle">
          play
        </SvgText>
        <Rect x={28} y={78} width={44} height={22} rx={11} fill={C.redPale} stroke={C.red} strokeWidth={2} />
        <SvgText x={50} y={93} fill="#B91C1C" fontSize="10" fontWeight="700" textAnchor="middle">
          stop
        </SvgText>

        <CartoonSparkle x={238} y={52} size={8} />
      </Svg>
    </IllustrationFrame>
  );
}

/** Slide 3 — drawer menu with saved search history */
export function HistoryIllustration({ width = 272, height = 210 }: IllustrationProps) {
  const rows = ["hello", "learn", "read"];

  return (
    <IllustrationFrame width={width} height={height} accent="#EDE9FE">
      <Svg width={width} height={height} viewBox="0 0 272 210">
        <Ellipse cx="136" cy="196" rx="62" ry="8" fill={C.shadow} opacity={0.35} />

        <PhoneShell x={92} y={18} w={120} h={168}>
          <Rect x={104} y={46} width={96} height={12} rx={6} fill={C.shadow} opacity={0.35} />
        </PhoneShell>

        <G>
          <Rect x={28} y={34} width={118} height={142} rx={16} fill={C.paper} stroke={C.ink} strokeWidth={STROKE} />
          <Rect x={28} y={34} width={118} height={34} rx={16} fill={C.blueDark} />
          <Rect x={28} y={52} width={118} height={16} fill={C.blueDark} />
          <SvgText x={44} y={56} fill={C.paper} fontSize="12" fontWeight="700">
            ☰  History
          </SvgText>

          {rows.map((word, index) => {
            const y = 82 + index * 34;
            return (
              <G key={word}>
                {index > 0 ? (
                  <Line x1="40" y1={y - 12} x2="134" y2={y - 12} stroke="#E2E8F0" strokeWidth={2} />
                ) : null}
                <Circle cx={46} cy={y} r={5} fill={C.blueLight} stroke={C.blue} strokeWidth={1.5} />
                <SvgText x={58} y={y + 5} fill={C.ink} fontSize="14" fontWeight="600">
                  {word}
                </SvgText>
                <Path
                  d={`M124 ${y - 4} L128 ${y} L124 ${y + 4}`}
                  fill="none"
                  stroke={C.inkSoft}
                  strokeWidth={2}
                  strokeLinecap="round"
                />
              </G>
            );
          })}

          <Rect x={40} y={162} width={94} height={22} rx={11} fill={C.bluePale} stroke={C.blue} strokeWidth={2} />
          <SvgText x={87} y={177} fill={C.blueDark} fontSize="10" fontWeight="700" textAnchor="middle">
            saved words
          </SvgText>
        </G>

        <Path
          d="M158 118 L178 118 L188 128 L178 138 L158 138 Z"
          fill={C.amberPale}
          stroke={C.ink}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <SvgText x="168" y="132" fill={C.inkSoft} fontSize="16" fontWeight="700" textAnchor="middle">
          →
        </SvgText>

        <CartoonSparkle x={230} y={44} size={8} />
        <CartoonSparkle x={210} y={170} size={7} />
      </Svg>
    </IllustrationFrame>
  );
}

export const ONBOARDING_ILLUSTRATIONS = [
  DictionaryIllustration,
  PronunciationIllustration,
  HistoryIllustration,
] as const;
