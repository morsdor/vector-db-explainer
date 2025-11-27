import { makeScene2D } from '@motion-canvas/2d';
import { createRef, all, waitFor, sequence, range } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';
import { Rect, Txt, Circle } from '@motion-canvas/2d/lib/components';
import { VectorSpace } from '../components/VectorSpace';

export default makeScene2D(function* (view) {
    view.fill(Colors.background);

    const graph = createRef<Rect>();
    const labelFruits = createRef<Txt>();
    const labelAnimals = createRef<Txt>();
    const labelVehicles = createRef<Txt>();

    view.add(
        <Txt
            text="The Vector Space"
            y={-450}
            {...TextStyles.h2}
        />
    );

    view.add(<VectorSpace ref={graph} y={50} scale={0} />);

    yield* graph().scale(1, 1);

    // Populate with random dots in clusters
    const fruitDots: Circle[] = [];
    const animalDots: Circle[] = [];
    const vehicleDots: Circle[] = [];

    // Fruits cluster (Top Left)
    for (let i = 0; i < 5; i++) {
        const dot = createRef<Circle>();
        view.add(<Circle ref={dot} x={-300 + Math.random() * 100} y={-200 + Math.random() * 100} size={10} fill={Colors.primary} opacity={0} />);
        fruitDots.push(dot());
    }

    // Animals cluster (Bottom Center)
    for (let i = 0; i < 5; i++) {
        const dot = createRef<Circle>();
        view.add(<Circle ref={dot} x={0 + Math.random() * 100} y={100 + Math.random() * 100} size={10} fill={Colors.secondary} opacity={0} />);
        animalDots.push(dot());
    }

    // Vehicles cluster (Top Right)
    for (let i = 0; i < 5; i++) {
        const dot = createRef<Circle>();
        view.add(<Circle ref={dot} x={300 + Math.random() * 100} y={-150 + Math.random() * 100} size={10} fill={Colors.accent} opacity={0} />);
        vehicleDots.push(dot());
    }

    yield* all(
        ...fruitDots.map(d => d.opacity(1, 0.5)),
        ...animalDots.map(d => d.opacity(1, 0.5)),
        ...vehicleDots.map(d => d.opacity(1, 0.5)),
    );

    // Labels
    view.add(<Txt ref={labelFruits} text="Fruits" x={-250} y={-250} {...TextStyles.body} fontSize={24} opacity={0} />);
    view.add(<Txt ref={labelAnimals} text="Animals" x={50} y={250} {...TextStyles.body} fontSize={24} opacity={0} />);
    view.add(<Txt ref={labelVehicles} text="Vehicles" x={350} y={-200} {...TextStyles.body} fontSize={24} opacity={0} />);

    yield* sequence(0.2,
        labelFruits().opacity(1, 0.5),
        labelAnimals().opacity(1, 0.5),
        labelVehicles().opacity(1, 0.5),
    );

    yield* waitFor(1);
});
