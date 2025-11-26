import Svg, { Circle } from 'react-native-svg';

export default function SettingsIcon({ color, size = 24 }: { color: string; size?: number }) {
    return (
        <Svg width={size} height={size} viewBox="0 0 24 24">
            <Circle cx="12" cy="12" r="10" fill={color} />
        </Svg>
    );
}