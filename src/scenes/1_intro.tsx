import { makeScene2D } from '@motion-canvas/2d';
import { createRef, all, delay, waitFor } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';
import { Rect, Txt } from '@motion-canvas/2d/lib/components';
import { TechBackground } from '../components/TechBackground';
import { AppIcon } from '../components/AppIcon';

export default makeScene2D(function* (view) {
    view.fill(Colors.background);

    const title = createRef<Txt>();
    const subtitle = createRef<Txt>();
    const app1 = createRef<Rect>();
    const app2 = createRef<Rect>();
    const app3 = createRef<Rect>();

    view.add(<TechBackground />);

    // Intro Title
    view.add(
        <Txt
            ref={title}
            {...TextStyles.h1}
            text="What is a Vector Database?"
            y={-50}
            opacity={0}
        />
    );

    view.add(
        <Txt
            ref={subtitle}
            {...TextStyles.body}
            text="(And why AI needs it)"
            y={50}
            opacity={0}
        />
    );

    yield* all(
        title().opacity(1, 1),
        title().y(-100, 1),
        delay(0.5, subtitle().opacity(1, 1)),
    );

    yield* waitFor(1);

    // Transition to AI Apps
    yield* all(
        title().opacity(0, 0.5),
        subtitle().opacity(0, 0.5),
    );

    view.add(<AppIcon ref={app1} name="Chat" x={-300} y={0} scale={0} color={Colors.primary.hex()} />);
    view.add(<AppIcon ref={app2} name="Art" x={0} y={0} scale={0} color={Colors.secondary.hex()} />);
    view.add(<AppIcon ref={app3} name="Code" x={300} y={0} scale={0} color={Colors.accent.hex()} />);

    yield* all(
        app1().scale(1, 0.5),
        delay(0.2, app2().scale(1, 0.5)),
        delay(0.4, app3().scale(1, 0.5)),
    );

    yield* waitFor(1);
});
