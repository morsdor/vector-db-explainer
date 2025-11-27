import { makeScene2D } from '@motion-canvas/2d';
import { createRef, all, waitFor, sequence } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';
import { Rect, Txt, Line, Circle } from '@motion-canvas/2d/lib/components';

export default makeScene2D(function* (view) {
    view.fill(Colors.background);

    const title = createRef<Txt>();
    const dogText = createRef<Txt>();
    const puppyText = createRef<Txt>();
    const cross = createRef<Line>();
    const check = createRef<Circle>();
    const connection = createRef<Line>();

    view.add(
        <Txt
            ref={title}
            text="Keywords vs Meaning"
            y={-400}
            {...TextStyles.h2}
        />
    );

    view.add(
        <Txt
            ref={dogText}
            text="Dog"
            x={-300}
            y={0}
            {...TextStyles.h1}
            fill={Colors.text}
        />
    );

    view.add(
        <Txt
            ref={puppyText}
            text="Puppy"
            x={300}
            y={0}
            {...TextStyles.h1}
            fill={Colors.text}
        />
    );

    // Keyword Match Failure
    yield* waitFor(0.5);

    const keywordLabel = createRef<Txt>();
    view.add(
        <Txt
            ref={keywordLabel}
            text="Keywords: Different Letters"
            y={200}
            {...TextStyles.body}
            fill={Colors.error}
            opacity={0}
        />
    );

    view.add(
        <Line
            ref={cross}
            points={[[-50, -50], [50, 50], [0, 0], [50, -50], [-50, 50]]}
            stroke={Colors.error}
            lineWidth={10}
            x={0}
            y={0}
            scale={0}
        />
    );

    yield* sequence(0.2,
        keywordLabel().opacity(1, 0.5),
        cross().scale(1, 0.5),
    );

    yield* waitFor(1);

    // Transition to Meaning
    yield* all(
        keywordLabel().opacity(0, 0.5),
        cross().opacity(0, 0.5),
    );

    const meaningLabel = createRef<Txt>();
    view.add(
        <Txt
            ref={meaningLabel}
            text="Meaning: Similar Concept"
            y={200}
            {...TextStyles.body}
            fill={Colors.accent}
            opacity={0}
        />
    );

    view.add(
        <Line
            ref={connection}
            points={[[-200, 0], [200, 0]]}
            stroke={Colors.accent}
            lineWidth={5}
            end={0}
        />
    );

    yield* sequence(0.2,
        meaningLabel().opacity(1, 0.5),
        connection().end(1, 0.5),
    );

    yield* waitFor(1);
});
