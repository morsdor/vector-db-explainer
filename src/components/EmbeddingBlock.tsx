import { Rect, Txt, Layout } from '@motion-canvas/2d/lib/components';
import { Colors, TextStyles } from '../styles';
import { Reference } from '@motion-canvas/core/lib/utils';

export interface EmbeddingBlockProps {
    x?: number;
    y?: number;
    scale?: number;
    ref?: Reference<Rect>;
}

export const EmbeddingBlock = ({ x = 0, y = 0, scale = 1, ref }: EmbeddingBlockProps) => (
    <Rect
        ref={ref}
        x={x}
        y={y}
        scale={scale}
        width={300}
        height={200}
        fill={Colors.surface}
        stroke={Colors.secondary}
        lineWidth={4}
        radius={20}
        shadowBlur={20}
        shadowColor={Colors.secondary}
    >
        <Txt
            text="Embedding Model"
            fill={Colors.text}
            fontFamily={TextStyles.fontFamily}
            fontSize={28}
            fontWeight={700}
            y={-50}
        />
        <Txt
            text="(Black Box)"
            fill={Colors.textMuted}
            fontFamily={TextStyles.fontFamily}
            fontSize={20}
            y={0}
        />
        <Txt
            text="Text -> Numbers"
            fill={Colors.accent}
            fontFamily={TextStyles.fontFamily}
            fontSize={20}
            y={50}
        />
    </Rect>
);
