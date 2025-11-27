import { makeScene2D } from '@motion-canvas/2d';
import { createRef, all, waitFor } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';
import { Rect, Txt, Layout } from '@motion-canvas/2d/lib/components';
import { DatabaseTable } from '../components/DatabaseTable';

export default makeScene2D(function* (view) {
    view.fill(Colors.background);

    const table = createRef<Layout>();
    const searchBar = createRef<Rect>();
    const searchText = createRef<Txt>();
    const errorText = createRef<Txt>();

    view.add(
        <Txt
            text="The Problem: Keywords"
            y={-400}
            {...TextStyles.h2}
        />
    );

    view.add(<DatabaseTable ref={table} y={50} scale={0} />);

    // Search Bar
    view.add(
        <Rect
            ref={searchBar}
            y={-250}
            width={600}
            height={80}
            fill={Colors.surface}
            stroke={Colors.primary}
            lineWidth={3}
            radius={40}
            scale={0}
        >
            <Txt
                ref={searchText}
                text='Query: "Young Dog"'
                fill={Colors.text}
                fontSize={32}
                fontFamily={TextStyles.fontFamily}
            />
        </Rect>
    );

    view.add(
        <Txt
            ref={errorText}
            text="NO MATCH FOUND"
            y={300}
            fill={Colors.error}
            fontSize={60}
            fontFamily={TextStyles.fontFamily}
            fontWeight={800}
            opacity={0}
        />
    );

    yield* all(
        table().scale(1, 0.5),
        waitFor(0.2, searchBar().scale(1, 0.5)),
    );

    yield* waitFor(1);

    // Simulate search failure
    yield* all(
        searchBar().stroke(Colors.error, 0.5),
        errorText().opacity(1, 0.5),
        errorText().scale(1.2, 0.5).to(1, 0.5),
    );

    yield* waitFor(1);
});
