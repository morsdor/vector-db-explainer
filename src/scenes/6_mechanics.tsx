import { makeScene2D } from '@motion-canvas/2d';
import { createRef, all, waitFor, sequence } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';
import { Rect, Txt, Circle, Line } from '@motion-canvas/2d/lib/components';
import { VectorSpace } from '../components/VectorSpace';
import { Scanner } from '../components/Scanner';

export default makeScene2D(function* (view) {
    view.fill(Colors.background);

    const graph = createRef<Rect>();
    const queryDot = createRef<Circle>();
    const scanner = createRef<Circle>();
    const matchLine = createRef<Line>();
    const distanceText = createRef<Txt>();

    // Existing data points
    const p1 = createRef<Circle>();
    const p2 = createRef<Circle>();
    const p3 = createRef<Circle>();

    view.add(
        <Txt
            text="The Mechanics: Vector Search"
            y={-450}
            {...TextStyles.h2}
        />
    );

    view.add(<VectorSpace ref={graph} y={50} scale={1} />);

    // Add points to graph
    graph().add(<Circle ref={p1} x={200} y={-100} size={15} fill={Colors.textMuted} />);
    graph().add(<Circle ref={p2} x={-150} y={150} size={15} fill={Colors.textMuted} />);
    graph().add(<Circle ref={p3} x={250} y={-50} size={15} fill={Colors.primary} />); // The Target

    // Query Point
    graph().add(<Circle ref={queryDot} x={-400} y={-300} size={20} fill={Colors.accent} opacity={0} />);
    graph().add(<Scanner ref={scanner} x={220} y={-80} />); // Scanner centered on query final pos

    // Animation
    yield* queryDot().opacity(1, 0.5);
    yield* queryDot().position([220, -80], 1); // Move query to position

    // Scan
    yield* all(
        scanner().size(300, 1),
        scanner().opacity(0, 1),
    );

    // Found Match
    view.add(
        <Line
            ref={matchLine}
            points={[[220, -30], [250, 0]]} // Adjusted for graph coordinates + offset
            stroke={Colors.accent}
            lineWidth={3}
            end={0}
        // We need to parent this to the graph or calculate absolute coordinates.
        // For simplicity, let's just parent to view and guess coords or use absolutePosition() if available (complex in MC).
        // Let's parent to graph to make it easier.
        />
    );
    // Re-add line to graph to share coordinate space
    matchLine().remove();
    graph().add(
        <Line
            ref={matchLine}
            points={[[220, -80], [250, -50]]}
            stroke={Colors.accent}
            lineWidth={3}
            end={0}
        />
    );

    yield* matchLine().end(1, 0.5);

    view.add(
        <Txt
            ref={distanceText}
            text="Distance: 0.15"
            x={350}
            y={-50}
            fill={Colors.accent}
            fontSize={24}
            fontFamily={TextStyles.fontFamily}
            opacity={0}
        />
    );

    yield* distanceText().opacity(1, 0.5);

    yield* waitFor(1);
});
