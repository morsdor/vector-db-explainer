import { Rect, Txt, Line, Layout } from '@motion-canvas/2d/lib/components';
import { Colors, TextStyles } from '../styles';
import { Reference } from '@motion-canvas/core/lib/utils';
import { all } from '@motion-canvas/core/lib/flow';

export interface DatabaseTableProps {
    x?: number;
    y?: number;
    scale?: number;
    ref?: Reference<Layout>;
}

export const DatabaseTable = ({ x = 0, y = 0, scale = 1, ref }: DatabaseTableProps) => (
    <Layout ref={ref} x={x} y={y} scale={scale} layout direction="column" gap={10}>
        {/* Header */}
        <Rect width={600} height={60} fill={Colors.primary} radius={10}>
            <Txt text="ID" x={-250} fill={Colors.text} fontSize={30} fontFamily={TextStyles.fontFamily} fontWeight={700} />
            <Txt text="CONTENT" x={0} fill={Colors.text} fontSize={30} fontFamily={TextStyles.fontFamily} fontWeight={700} />
            <Txt text="TAGS" x={250} fill={Colors.text} fontSize={30} fontFamily={TextStyles.fontFamily} fontWeight={700} />
        </Rect>

        {/* Rows */}
        <Rect width={600} height={60} fill={Colors.surface} radius={10} stroke={Colors.grid} lineWidth={2}>
            <Txt text="1" x={-250} fill={Colors.textMuted} fontSize={24} fontFamily={TextStyles.fontFamily} />
            <Txt text="Cute Puppy" x={0} fill={Colors.text} fontSize={24} fontFamily={TextStyles.fontFamily} />
            <Txt text="dog, pet" x={250} fill={Colors.textMuted} fontSize={24} fontFamily={TextStyles.fontFamily} />
        </Rect>
        <Rect width={600} height={60} fill={Colors.surface} radius={10} stroke={Colors.grid} lineWidth={2}>
            <Txt text="2" x={-250} fill={Colors.textMuted} fontSize={24} fontFamily={TextStyles.fontFamily} />
            <Txt text="Fast Car" x={0} fill={Colors.text} fontSize={24} fontFamily={TextStyles.fontFamily} />
            <Txt text="auto, speed" x={250} fill={Colors.textMuted} fontSize={24} fontFamily={TextStyles.fontFamily} />
        </Rect>
        <Rect width={600} height={60} fill={Colors.surface} radius={10} stroke={Colors.grid} lineWidth={2}>
            <Txt text="3" x={-250} fill={Colors.textMuted} fontSize={24} fontFamily={TextStyles.fontFamily} />
            <Txt text="Fresh Apple" x={0} fill={Colors.text} fontSize={24} fontFamily={TextStyles.fontFamily} />
            <Txt text="fruit, food" x={250} fill={Colors.textMuted} fontSize={24} fontFamily={TextStyles.fontFamily} />
        </Rect>
    </Layout>
);
