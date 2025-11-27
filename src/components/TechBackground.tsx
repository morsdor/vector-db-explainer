import { Line, Rect } from '@motion-canvas/2d/lib/components';
import { range } from '@motion-canvas/core/lib/utils';
import { Colors } from '../styles';

export const TechBackground = () => (
    <Rect
        width={1920}
        height={1080}
        fill={Colors.background}
    >
        {/* Vertical Lines */}
        {range(20).map(i => (
            <Line
                points={[
                    [-960 + i * 100, -540],
                    [-960 + i * 100, 540],
                ]}
                stroke={Colors.grid}
                lineWidth={2}
            />
        ))}
        {/* Horizontal Lines */}
        {range(12).map(i => (
            <Line
                points={[
                    [-960, -540 + i * 100],
                    [960, -540 + i * 100],
                ]}
                stroke={Colors.grid}
                lineWidth={2}
            />
        ))}
    </Rect>
);
