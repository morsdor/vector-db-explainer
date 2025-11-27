import { makeScene2D } from '@motion-canvas/2d';
import { createRef, all, waitFor, sequence } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';
import { Rect, Txt } from '@motion-canvas/2d/lib/components';
import { AppIcon } from '../components/AppIcon';

export default makeScene2D(function* (view) {
    view.fill(Colors.background);

    const card1 = createRef<Rect>();
    const card2 = createRef<Rect>();
    const card3 = createRef<Rect>();

    view.add(
        <Txt
            text="Real-World Use Cases"
            y={-400}
            {...TextStyles.h2}
        />
    );

    const createCard = (ref: any, x: number, title: string, icon: string, color: string) => (
        <Rect
            ref={ref}
            x={x}
            y={50}
            width={300}
            height={400}
            fill={Colors.surface}
            stroke={color}
            lineWidth={4}
            radius={20}
            scale={0}
        >
            <AppIcon name={icon} y={-50} scale={1.5} color={color} />
            <Txt
                text={title}
                y={100}
                fill={Colors.text}
                fontSize={32}
                fontFamily={TextStyles.fontFamily}
                fontWeight={600}
            />
        </Rect>
    );

    view.add(createCard(card1, -350, "Semantic Search", "Search", Colors.primary.hex()));
    view.add(createCard(card2, 0, "Recommendations", "Star", Colors.secondary.hex()));
    view.add(createCard(card3, 350, "GenAI Memory", "Brain", Colors.accent.hex()));

    yield* sequence(0.3,
        card1().scale(1, 0.5),
        card2().scale(1, 0.5),
        card3().scale(1, 0.5),
    );

    yield* waitFor(2);
});
