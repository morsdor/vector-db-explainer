import { Rect, Circle, Line, Txt } from '@motion-canvas/2d/lib/components';
import { Colors, TextStyles } from '../styles';
import { Reference } from '@motion-canvas/core/lib/utils';

export interface VectorSpaceProps {
    x?: number;
    y?: number;
    scale?: number;
    ref?: Reference<Rect>;
}

export const VectorSpace = ({ x = 0, y = 0, scale = 1, ref }: VectorSpaceProps) => (
    <Rect ref={ref} x={x} y={y} scale={scale} width={600} height={600}>
        {/* Axes */}
        <Line
            points={[[-280, 280], [280, 280]]}
            stroke={Colors.textMuted}
            lineWidth={4}
            endArrow
            arrowSize={15}
        />
        <Line
            points={[[-280, 280], [-280, -280]]}
            stroke={Colors.textMuted}
            lineWidth={4}
            endArrow
            arrowSize={15}
        />
        <Txt text="Meaning A" x={280} y={310} fill={Colors.textMuted} fontSize={20} fontFamily={TextStyles.fontFamily} />
        <Txt text="Meaning B" x={-330} y={-280} fill={Colors.textMuted} fontSize={20} fontFamily={TextStyles.fontFamily} rotation={-90} />
    </Rect>
);
