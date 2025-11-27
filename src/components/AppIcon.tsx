import { Rect, Txt, Circle } from '@motion-canvas/2d/lib/components';
import { Colors, TextStyles } from '../styles';
import { Reference } from '@motion-canvas/core/lib/utils';

export interface AppIconProps {
    name: string;
    color?: string;
    x?: number;
    y?: number;
    scale?: number;
    ref?: Reference<Rect>;
}

export const AppIcon = ({ name, color = Colors.primary.hex(), x = 0, y = 0, scale = 1, ref }: AppIconProps) => (
    <Rect
        ref={ref}
        x={x}
        y={y}
        width={150}
        height={150}
        radius={30}
        fill={Colors.surface}
        stroke={color}
        lineWidth={4}
        scale={scale}
        shadowBlur={20}
        shadowColor={color}
    >
        <Circle
            size={80}
            fill={color}
            opacity={0.2}
        />
        <Txt
            text={name[0]}
            fill={Colors.text}
            fontFamily={TextStyles.fontFamily}
            fontSize={60}
            fontWeight={700}
        />
        <Txt
            y={100}
            text={name}
            fill={Colors.text}
            fontFamily={TextStyles.fontFamily}
            fontSize={24}
        />
    </Rect>
);
