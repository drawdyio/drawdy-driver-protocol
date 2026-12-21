import { ProtocolCommand } from "./base";

/**
 * Physical properties of an element. They are set when the element starts
 * moving; while it moves, the properties it started with are kept.
 * Units: 1 meter = 1 canvas unit, mass in kg, inertia in kg·m².
 */
export type PhysicsBody = {
    mass: number;
    inertia: number;
    /** 9.8 m/s² downwards. A body with gravity never comes to rest. */
    gravity: boolean;
    /** Fraction of velocity lost per second. 0 never slows down. */
    linearDrag: number;
    angularDrag: number;
};

/**
 * Applies a force (newtons) and a torque (N·m) to an element for one physics
 * tick (1/120 s). Every board in the collaboration simulates the motion from
 * this one call; the board of whoever pushed last saves the position once
 * the element comes to rest. Grouped elements are rejected.
 */
export type ScenePhysicsCommand = ProtocolCommand<
    "command:scene:apply-force",
    {
        drawdyElementId: string;
        force: { x: number; y: number };
        torque: number;
        body: PhysicsBody;
    },
    { applied: boolean }
>;
