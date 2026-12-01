import { DomElementSchema } from "../dom-element-schema";
import {
    DrawdyElementCommon,
    StrokeDash,
    TextAlign,
    TextFontFamily,
} from "./common";
import { LineSchema } from "./line";

export * from "./common";
export * from "./line";

export type DrawdyElementSchema =
    | (DrawdyElementCommon & {
          type: "frame";
          name?: string;
          position: [number, number];
          width: number;
          height: number;
          rotation: number;
          meta: Record<string, any>;
      })
    | (DrawdyElementCommon & {
          type: "freedraw";
          points: number[];
          width: number;
          height: number;
          /** Render the stroke as a Catmull-Rom spline through its points. */
          spline?: boolean;
          meta: Record<string, any>;
      })
    | (DrawdyElementCommon & {
          type: "shape";
          componentType?: "rect" | "circle" | "diamond";
          x: number;
          y: number;
          width: number;
          height: number;
          strokeColor: string;
          fillColor: string;
          strokeWidth?: number;
          strokeDash?: StrokeDash;
          cornerRadius?: number;
          /** 0 = crisp, higher = sketchier. */
          roughness?: number;
          /** Label rendered inside the shape. */
          text?: string;
          fontSize?: number;
          textAlign?: TextAlign;
          textVerticalAlign?: "top" | "middle" | "bottom";
      })
    | (DrawdyElementCommon & {
          type: "shape";
          componentType: "sticky-note";
          x: number;
          y: number;
          /** Defaults to 200. */
          width?: number;
          /** Defaults to 193. */
          height?: number;
          /**
           * Paper colour: a palette name ("blue", "lime", "orange", "teal",
           * "purple", "pink", "neutral") or a `#rrggbb` hex. Defaults to blue.
           */
          fillColor?: string;
          text?: string;
          /** Defaults to 16. */
          fontSize?: number;
          /** Defaults to "left". */
          textAlign?: TextAlign;
      })
    | LineSchema
    | (DrawdyElementCommon & {
          type: "image";
          x: number;
          y: number;
          width: number;
          height: number;
          isEditable?: boolean;
      } & ({ url: string; blob?: never } | { url?: never; blob: Blob }))
    | (DrawdyElementCommon & {
          type: "text";
          x: number;
          y: number;
          /**
           * Width and height and be measured later.
           */
          width?: number;
          height?: number;
          text: string;
          fontSize: number;
          color: string;
          textAlign?: TextAlign;
          fontFamily?: TextFontFamily;
      })
    | (Omit<DrawdyElementCommon, "layer"> & {
          /** @deprecated Use `type: "iframe"` to put a page on the board. */
          type: "component";
          x: number;
          y: number;
          width: number;
          height: number;
          schema: DomElementSchema;
      })
    | (Omit<DrawdyElementCommon, "layer"> & {
          type: "iframe";
          x: number;
          y: number;
          width: number;
          height: number;
          label?: string;
      } & ({ html: string; url?: never } | { url: string; html?: never }));

export type DrawdyPreviewElementSchema = Exclude<
    DrawdyElementSchema,
    { type: "image" }
>;
