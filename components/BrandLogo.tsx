import Svg, { Circle, Path } from "react-native-svg";

type BrandLogoProps = {
  size?: number;
};

export function BrandLogo({ size = 48 }: BrandLogoProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 180 180" fill="none" accessibilityLabel="One Thought Golf logo">
      <Path
        d="M118 35 A59 59 0 1 0 118 143"
        stroke="#F4F0E7"
        strokeWidth={11}
        strokeLinecap="round"
      />
      <Path d="M119 35 V73" stroke="#87905A" strokeWidth={3} strokeLinecap="round" />
      <Path d="M122 37 C135 39 144 45 158 49 C145 53 136 59 122 63 Z" fill="#87905A" />
      <Path d="M72 75 H160 C156 83 150 87 141 87 H117 V111 H107 V87 H72 Z" fill="#F4F0E7" />
      <Path d="M103 111 H122 C116 116 112 121 112 130 L115 163 Q115.2 166 116.5 163 L120 130 C121 121 125 116 132 111 Z" fill="#87905A" />
      <Circle cx={62} cy={95} r={2.6} fill="#87905A" opacity={0.75} />
      <Circle cx={67} cy={105} r={2.8} fill="#87905A" opacity={0.8} />
      <Circle cx={74} cy={114} r={2.8} fill="#87905A" opacity={0.82} />
      <Circle cx={83} cy={121} r={2.6} fill="#87905A" opacity={0.84} />
      <Circle cx={93} cy={126} r={2.5} fill="#87905A" opacity={0.85} />
      <Circle cx={103} cy={129} r={2.3} fill="#87905A" opacity={0.86} />
      <Circle cx={57} cy={84} r={2.4} fill="#87905A" opacity={0.65} />
      <Circle cx={64} cy={93} r={2.4} fill="#87905A" opacity={0.7} />
    </Svg>
  );
}
