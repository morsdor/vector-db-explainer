import { makeScene2D } from '@motion-canvas/2d';
import { createRef, all, waitFor, sequence, makeRef } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';
import { Rect, Txt, Circle, Line } from '@motion-canvas/2d/lib/components';
import { EmbeddingBlock } from '../components/EmbeddingBlock';
import { VectorSpace } from '../components/VectorSpace';

export default makeScene2D(function* (view) {
    view.fill(Colors.background);

    const model = createRef<Rect>();
    const graph = createRef<Rect>();
    const word1 = createRef<Txt>();
    const word2 = createRef<Txt>();
    const word3 = createRef<Txt>();

    const dot1 = createRef<Circle>();
    const dot2 = createRef<Circle>();
    const dot3 = createRef<Circle>();

    view.add(
        <Txt
            text="The Solution: Embeddings"
            y={-450}
            {...TextStyles.h2}
        />
    );

    view.add(<EmbeddingBlock ref={model} x={-500} y={0} scale={0} />);
    view.add(<VectorSpace ref={graph} x={400} y={50} scale={0} />);

    // Words to embed
    view.add(<Txt ref={word1} text="Dog" x={-800} y={-100} {...TextStyles.body} opacity={0} />);
    view.add(<Txt ref={word2} text="Puppy" x={-800} y={0} {...TextStyles.body} opacity={0} />);
    view.add(<Txt ref={word3} text="Car" x={-800} y={100} {...TextStyles.body} opacity={0} />);

    // Dots on graph
    view.add(<Circle ref={dot1} x={400} y={50} size={20} fill={Colors.accent} opacity={0} />); // Dog
    view.add(<Circle ref={dot2} x={420} y={70} size={20} fill={Colors.accent} opacity={0} />); // Puppy
    view.add(<Circle ref={dot3} x={600} y={-150} size={20} fill={Colors.error} opacity={0} />); // Car

    yield* all(
        model().scale(1, 0.5),
        graph().scale(1, 0.5),
    );

    // Animate Word 1: Dog
    yield* sequence(0.2,
        word1().opacity(1, 0.3),
        word1().position([-500, 0], 0.5), // Move to model
        word1().opacity(0, 0.2), // Disappear into model
        dot1().opacity(1, 0.2), // Appear on graph
        dot1().position([250, -50], 0.5), // Move to position (Dog)
    );

    // Animate Word 2: Puppy
    yield* sequence(0.2,
        word2().opacity(1, 0.3),
        word2().position([-500, 0], 0.5),
        word2().opacity(0, 0.2),
        dot2().opacity(1, 0.2),
        dot2().position([280, -30], 0.5), // Move to position (Puppy - close to Dog)
    );

    // Animate Word 3: Car
    yield* sequence(0.2,
        word3().opacity(1, 0.3),
        word3().position([-500, 0], 0.5),
        word3().opacity(0, 0.2),
        dot3().opacity(1, 0.2),
        dot3().position([550, 200], 0.5), // Move to position (Car - far away)
    );

    // Draw connection between Dog and Puppy
    const connection = createRef<Line>();
    view.add(
        <Line
            ref={connection}
            points={[[250, -50], [280, -30]]}
            stroke={Colors.text}
            lineWidth={2}
            lineDash={[5, 5]}
            end={0}
        />
    );

    yield* connection().end(1, 0.5);

    const closeMeaningText = createRef<Txt>();
    view.add(
        <Txt
            ref={closeMeaningText}
            text="Close Meaning!"
            x={265}
            y={-80}
            fill={Colors.text}
            fontSize={20}
            fontFamily={TextStyles.fontFamily}
            opacity={0}
        />
    );

    yield* closeMeaningText().opacity(1, 0.5);

    yield* waitFor(1);
});
