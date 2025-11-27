import { makeScene2D } from '@motion-canvas/2d';
import { createRef, all, waitFor, sequence } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';
import { Rect, Txt } from '@motion-canvas/2d/lib/components';

export default makeScene2D(function* (view) {
    view.fill(Colors.background);

    const title = createRef<Txt>();
    const p1 = createRef<Txt>();
    const p2 = createRef<Txt>();
    const p3 = createRef<Txt>();

    view.add(
        <Txt
            ref={title}
            text="Key Takeaways"
            y={-300}
            {...TextStyles.h2}
            opacity={0}
        />
    );

    const createPoint = (ref: any, text: string, y: number) => (
        <Txt
            ref={ref}
            text={text}
            y={y}
            {...TextStyles.body}
            fontSize={40}
            opacity={0}
        />
    );

    view.add(createPoint(p1, "1. Embeddings capture MEANING", -100));
    view.add(createPoint(p2, "2. Vector DBs search by SIMILARITY", 50));
    view.add(createPoint(p3, "3. Essential for AI Memory & Context", 200));

    yield* title().opacity(1, 1);

    yield* sequence(0.5,
        p1().opacity(1, 0.8),
        p2().opacity(1, 0.8),
        p3().opacity(1, 0.8),
    );

    yield* waitFor(2);
});
