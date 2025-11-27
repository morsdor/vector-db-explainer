import { Rect, Txt } from '@motion-canvas/2d/lib/components';
import { Colors, TextStyles } from '../styles';
import { Reference } from '@motion-canvas/core/lib/utils';

export interface ArchitectureNodeProps {
    text: string;
    x?: number;
    y?: number;
    width?: number;
    height?: number;
    color?: string;
    ref?: Reference<Rect>;
}

export const ArchitectureNode = ({ text, x = 0, y = 0, width = 200, height = 100, color = Colors.primary.hex(), ref }: ArchitectureNodeProps) => (
    <Rect
        ref={ref}
        x={x}
        y={y}
        width={width}
        height={height}
        fill={Colors.surface}
        stroke={color}
        lineWidth={3}
        radius={15}
        shadowBlur={15}
        shadowColor={color}
    >
        <Txt
            text={text}
            fill={Colors.text}
            fontFamily={TextStyles.fontFamily}
            fontSize={24}
            fontWeight={600}
        />
    </Rect>
);
