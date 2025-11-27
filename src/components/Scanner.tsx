import { Circle } from '@motion-canvas/2d/lib/components';
import { Colors } from '../styles';
import { Reference } from '@motion-canvas/core/lib/utils';

export interface ScannerProps {
    x?: number;
    y?: number;
    ref?: Reference<Circle>;
}

export const Scanner = ({ x = 0, y = 0, ref }: ScannerProps) => (
    <Circle
        ref={ref}
        x={x}
        y={y}
        size={0}
        stroke={Colors.accent}
        lineWidth={2}
        opacity={0.5}
        fill={Colors.accent}
    />
);
