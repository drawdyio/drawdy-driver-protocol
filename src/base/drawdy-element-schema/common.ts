export type DrawdyElement = { id: string };

export type LineBinding = {
    drawdyElementId: string;
    anchorX: number;
    anchorY: number;
};

export type SceneElementType =
    | "component"
    | "freedraw"
    | "frame"
    | "iframe"
    | "image"
    | "path"
    | "text";

export type ShapeComponentType = "rect" | "circle" | "diamond" | "sticky-note";

export type SubscribeableProperties = ElementStyle & {
    meta: Record<string, unknown>;
    locked: boolean;
    groupId: string;
    frameId: string;
    x: number;
    y: number;
    width: number;
    height: number;
    points: [number, number][];
    rotation: number;
    text: string;
    frameName: string;
    startBinding: LineBinding;
    endBinding: LineBinding;
    crop: ImageCrop;
    textLines: TextLine[];
    html: string;
    url: string;
    label: string;
} & (
        | {
              type: Exclude<SceneElementType, "path">;
              componentType?: never;
          }
        | {
              type: "path";
              componentType: ShapeComponentType;
          }
    );

export type SubscribeableKey = keyof SubscribeableProperties;

export type AnimatedProp<T> = T[];

export type ColorComponents = [number, number, number];

export type ColorAnimation = {
    type: "rgb" | "oklch";
    components: AnimatedProp<ColorComponents>;
};

export type LocalAnimationTransform = Partial<{
    x: AnimatedProp<number>;
    y: AnimatedProp<number>;
    width: AnimatedProp<number>;
    height: AnimatedProp<number>;
    rotation: AnimatedProp<number>;
    opacity: AnimatedProp<number>;
    strokeColor: ColorAnimation;
    textColor: ColorAnimation;
    fillColor: ColorAnimation;
}>;

export type LocalAnimation = {
    time: {
        durationMs: number;
        curve: "linear" | "ease-in-out";
        repeat: "none" | "ping-pong" | "loop";
    };
    animation: {
        transform: LocalAnimationTransform;
        curve: "linear" | "catmull";
    };
};

export type ImageCrop = {
    topLeft: [number, number];
    bottomRight: [number, number];
};

export type ImageCropShape = "rectangle" | "circle";

export type TextLine = {
    text: string;
    start: number;
    end: number;
    y: number;
    height: number;
};

export type UpdateableProperties = ElementStyle &
    Partial<{
        meta: Record<string, unknown>;
        locked: boolean;
        groupId: string | null;
        frameId: string | null;
        localAnimation: LocalAnimation | null;
        frameName: string;
        text: string;
        crop: ImageCrop | null;
        cropShape: ImageCropShape;
        html: string;
        url: string;
        label: string;
        width: number;
        height: number;
        transform: Partial<{
            /**
             * Absolute
             */
            x: number;
            /**
             * Absolute
             */
            y: number;
        }>;
    }>;

export type SubscribedDrawdyElement = DrawdyElement &
    Partial<SubscribeableProperties>;

export type StrokeDash = "solid" | "dashed" | "dotted";

export type TextAlign = "left" | "center" | "right";

export type TextFontFamily = "handwriting" | "sans" | "serif" | "mono";

export type FillStyle = "solid" | "hachure" | "cross-hatch";

export type ElementStyle = {
    layer?: number;
    strokeColor?: string;
    textColor?: string;
    fillColor?: string;
    strokeWidth?: number;
    lineStrokeWidth?: number;
    opacity?: number;
    cornerRadius?: number;
    strokeDash?: StrokeDash;
    fillStyle?: FillStyle;
    seed?: number;
    roughness?: number;
};

export interface DrawdyElementCommon extends ElementStyle {
    drawdyElementId: string;
    meta?: Record<string, any>;
    groupId?: string;
    /** Id of the frame this element belongs to. */
    frameId?: string;
}
