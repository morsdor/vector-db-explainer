import { makeScene2D } from '@motion-canvas/2d';
import { createRef, all, waitFor, sequence } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';
import { Rect, Txt, Line } from '@motion-canvas/2d/lib/components';
import { ArchitectureNode } from '../components/ArchitectureNode';

export default makeScene2D(function* (view) {
    view.fill(Colors.background);

    const userNode = createRef<Rect>();
    const dbNode = createRef<Rect>();
    const llmNode = createRef<Rect>();

    const arrow1 = createRef<Line>();
    const arrow2 = createRef<Line>();
    const arrow3 = createRef<Line>();

    view.add(
        <Txt
            text="RAG Architecture"
            y={-450}
            {...TextStyles.h2}
        />
    );

    view.add(<ArchitectureNode ref={userNode} text="User Query" x={-600} y={0} color={Colors.text.hex()} />);
    view.add(<ArchitectureNode ref={dbNode} text="Vector DB" x={0} y={0} color={Colors.primary.hex()} />);
    view.add(<ArchitectureNode ref={llmNode} text="LLM (AI)" x={600} y={0} color={Colors.secondary.hex()} />);

    // Arrows
    view.add(
        <Line
            ref={arrow1}
            points={[[-500, 0], [-100, 0]]}
            stroke={Colors.textMuted}
            lineWidth={4}
            endArrow
            arrowSize={15}
            end={0}
        />
    );

    view.add(
        <Line
            ref={arrow2}
            points={[[100, 0], [500, 0]]}
            stroke={Colors.primary}
            lineWidth={4}
            endArrow
            arrowSize={15}
            end={0}
        />
    );

    // Context Label
    const contextLabel = createRef<Txt>();
    view.add(
        <Txt
            ref={contextLabel}
            text="+ Context"
            x={300}
            y={-40}
            fill={Colors.primary}
            fontSize={24}
            fontFamily={TextStyles.fontFamily}
            opacity={0}
        />
    );

    // Animation Flow
    yield* arrow1().end(1, 1); // User -> DB
    yield* all(
        dbNode().scale(1.1, 0.2).to(1, 0.2), // DB Pulse
        arrow2().end(1, 1), // DB -> LLM
        contextLabel().opacity(1, 0.5),
    );

    yield* llmNode().scale(1.1, 0.2).to(1, 0.2); // LLM Pulse

    yield* waitFor(1);
});
