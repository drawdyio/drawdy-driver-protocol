import { AuthCommand } from "../auth";
import { DistributiveOmit, ProtocolCommand } from "../base";
import { CollaborationCommand } from "../collaboration";
import { ContextMenu } from "../context-menu";
import { DomElementSchema } from "../dom-element-schema";
import {
    DrawdyElementSchema,
    DrawdyPreviewElementSchema,
} from "../drawdy-element-schema";
import {
    SubscribeableKey,
    SubscribedDrawdyElement,
    UpdateableProperties,
} from "../drawdy-element-schema/common";
import { MicrophoneCommand } from "../microphone";
import { ScenePhysicsCommand } from "../physics";
import { ScenePreviewCommand } from "../preview";
import { DriverSubscription } from "../subscription";
import {
    ActiveToolName,
    CustomToolIcon,
    StyleableToolId,
    ToolStyleState,
} from "../tool-state";
import { WebcamCommand } from "../webcam";

export type FloatingElementCreateRequest = {
    domId: string;
    /**
     * The fixed position in the dom.
     */
    position: { x: number; y: number };
    schema: DomElementSchema;
    /**
     * When true, clicking outside the element dismisses it — same
     * effect as command:dom:remove-floating-element. The driver is NOT
     * notified; poll command:dom:element-rect if you need to know.
     * Defaults to false.
     *
     * I might add a notification subscription in the future.
     */
    barrierDismissible?: boolean;
    /**
     * IF true, it avoids collision like a popover
     */
    asPopover?: boolean;
};

/**
 * Commands set sent from driver to drawdy.
 */
export type DriverCommand =
    | ProtocolCommand<
          "command:camera:get-info",
          undefined,
          {
              x: number;
              y: number;
              zoom: number;
          }
      >
    | ProtocolCommand<
          "command:camera:fly-to-elements",
          {
              drawdyElementIds: string[];
              flyDurationMs: number;
              zoom: number;
          },
          undefined
      >
    | ProtocolCommand<
          "command:camera:fly-to-rect",
          {
              rect: {
                  x: number;
                  y: number;
                  width: number;
                  height: number;
              };
              flyDurationMs: number;
              /**
               * The max zoom; fly-to fits the rect.
               */
              zoom: number;
          },
          undefined
      >
    | ProtocolCommand<
          "command:camera:screen-to-canvas",
          { x: number; y: number },
          { x: number; y: number }
      >
    | ProtocolCommand<
          "command:camera:canvas-to-screen",
          { x: number; y: number },
          { x: number; y: number }
      >
    | ProtocolCommand<
          "command:camera:get-viewport-rect",
          undefined,
          {
              /**
               * The visible canvas area in canvas coordinates.
               */
              rect: {
                  x: number;
                  y: number;
                  width: number;
                  height: number;
              };
          }
      >
    | ProtocolCommand<
          "command:dom:create-action-button",
          {
              domElementId: string;
              /**
               * For now only svg, might support png too in the future.
               */
              svg: string;
          },
          { created: boolean }
      >
    | ProtocolCommand<
          "command:webview:create",
          {
              webviewDomId: string;
              htmlContent: string;
              /**
               * When true, closing the webview hides it. The webview stays active and dies with the tab.
               * However this consumes resources. If possible, make your webview stateless.
               */
              keepStateWhenClosed?: boolean;
          },
          { created: boolean }
      >
    | ProtocolCommand<
          "command:webview:hide",
          {
              webviewDomId: string;
          },
          undefined
      >
    | ProtocolCommand<
          "command:dom:window-size",
          undefined,
          { width: number; height: number }
      >
    | ProtocolCommand<
          "command:dom:enter-fullscreen",
          undefined,
          {
              /**
               * false when the browser refused or doesn't support it.
               */
              entered: boolean;
          }
      >
    | ProtocolCommand<
          "command:dom:exit-fullscreen",
          undefined,
          {
              /**
               * false when the document wasn't fullscreen.
               */
              exited: boolean;
          }
      >
    | ProtocolCommand<
          "command:dom:element-rect",
          { elementId: string },
          { width: number; height: number; x: number; y: number }
      >
    | ProtocolCommand<
          "command:dom:create-floating-element",
          FloatingElementCreateRequest,
          { created: boolean }
      >
    | ProtocolCommand<
          "command:dom:upsert-floating-element",
          FloatingElementCreateRequest,
          { created: boolean }
      >
    | ProtocolCommand<
          "command:dom:update-floating-element",
          {
              domId: string;
              position: { x: number; y: number };
              schema: DomElementSchema;
          },
          undefined
      >
    | ProtocolCommand<
          "command:dom:remove-floating-element",
          {
              domId: string;
          },
          { removed: boolean }
      >
    | ProtocolCommand<
          "command:dom:move-floating-element",
          {
              domId: string;
              position: { x: number; y: number };
          },
          undefined
      >
    | ProtocolCommand<
          "command:scene:add-drawdy-elements",
          {
              elements: DrawdyElementSchema[];
          },
          undefined
      >
    | ProtocolCommand<
          "command:scene:create-drawdy-preview-elements",
          {
              elements: DrawdyPreviewElementSchema[];
              hitTestable?: boolean;
          },
          { previewed: number; previewId: string }
      >
    | ProtocolCommand<
          "command:scene:delete-drawdy-preview-elements",
          {
              previewIds: string[];
          },
          { deleted: number }
      >
    | ProtocolCommand<
          "command:scene:update-drawdy-preview-elements",
          {
              elements: DrawdyPreviewElementSchema[];
          },
          { updated: number }
      >
    | ProtocolCommand<
          "command:scene:get-image-source",
          { drawdyElementId: string },
          { blob: Blob }
      >
    | ProtocolCommand<
          "command:scene:duplicate-drawdy-elements",
          {
              duplicates: {
                  drawdyElementId: string;
                  properties?: UpdateableProperties;
              }[];
          },
          {
              newDrawdyElementIds: Record<string, string>;
          }
      >
    | ProtocolCommand<
          "command:scene:remove-drawdy-elements",
          {
              drawdyElementIds: string[];
          },
          {
              removed: number;
          }
      >
    | ProtocolCommand<
          "command:scene:query-rect",
          {
              rect: {
                  x: number;
                  y: number;
                  width: number;
                  height: number;
              };
              properties: SubscribeableKey[];
          },
          {
              drawdyElements: SubscribedDrawdyElement[];
          }
      >
    | ProtocolCommand<
          "command:scene:set-selection",
          {
              drawdyElementIds: string[];
          },
          undefined
      >
    | ProtocolCommand<"command:scene:clear-selection", undefined, undefined>
    | ProtocolCommand<
          "command:scene:capture-screenshot",
          {
              area: {
                  width: number;
                  height: number;
                  x: number;
                  y: number;
              };
          },
          { png: Blob }
      >
    | ProtocolCommand<
          "command:scene:get-drawdy-elements",
          {
              properties: SubscribeableKey[];
              drawdyElementIds?: string[];
          },
          {
              drawdyElements: SubscribedDrawdyElement[];
          }
      >
    | ProtocolCommand<
          "command:scene:update-drawdy-elements",
          {
              updates: {
                  drawdyElementId: string;
                  /**
                   * `meta` is merged into the element's existing meta; other
                   * properties are set as given.
                   */
                  properties: UpdateableProperties;
              }[];
          },
          {
              updated: number;
          }
      >
    | ProtocolCommand<
          "command:scene:get-current-selected-drawdy-elements",
          undefined,
          {
              drawdyElementIds: string[];
          }
      >
    | ProtocolCommand<
          "command:scene:query-combined-rect",
          {
              drawdyElementIds: string[];
          },
          {
              /**
               * The union of the elements' bounding rects; null when none of
               * the ids exist.
               */
              rect: {
                  x: number;
                  y: number;
                  width: number;
                  height: number;
              } | null;
          }
      >
    | ProtocolCommand<
          "command:scene:element-rects",
          {
              drawdyElementIds: string[];
          },
          {
              rects: {
                  drawdyElementId: string;
                  rect: {
                      x: number;
                      y: number;
                      width: number;
                      height: number;
                  };
              }[];
          }
      >
    | ProtocolCommand<
          "command:webview:post-message",
          {
              webviewDomId: string;
              message: unknown;
              transfer?: Transferable[];
          },
          {
              /**
               * false when the webview doesn't exist or isn't connected yet.
               */
              posted: boolean;
          }
      >
    | ProtocolCommand<
          "command:tools:get-active",
          undefined,
          {
              toolId: ActiveToolName | null;
          }
      >
    | ProtocolCommand<
          "command:tools:set-active",
          {
              toolId: ActiveToolName;
          },
          undefined
      >
    | ProtocolCommand<
          "command:tools:register-custom-tool",
          {
              name: string;
              toolbarIcon: CustomToolIcon;
              cursorIcon?: CustomToolIcon;
          },
          | { created: true; errorReason?: never }
          | { created: false; errorReason: "tool-name-collision" }
      >
    | ProtocolCommand<
          "command:tools:remove-custom-tool",
          { name: string },
          { removed: boolean }
      >
    | ProtocolCommand<
          "command:tools:update-settings",
          {
              settings: {
                  strokeColor?: string;
                  strokeWidth?: number;
                  opacity?: number;
                  strokeTexture?: Record<string, unknown> | null;
              };
          },
          undefined
      >
    | ProtocolCommand<
          "command:scene:query-tool-style-state",
          { toolId: StyleableToolId },
          { state: ToolStyleState | null }
      >
    | ProtocolCommand<
          "command:tools:emulate-pointer",
          {
              points: Array<[number, number]>;
              interpMethod: "linear" | "catmull";
          },
          undefined
      >
    | ProtocolCommand<
          "command:context-menu:add",
          ContextMenu,
          { added: boolean }
      >
    | ProtocolCommand<
          "command:context-menu:remove",
          {
              menuId: string;
          },
          { removed: boolean }
      >
    | ProtocolCommand<
          "command:kv-storage:set",
          {
              key: string;
              payload: Record<string, unknown>;
          },
          undefined
      >
    | ProtocolCommand<
          "command:kv-storage:get",
          { key: string },
          {
              got?: Record<string, unknown>;
          }
      >
    | ProtocolCommand<
          "command:kv-storage:delete",
          { key: string },
          {
              deleted: boolean;
          }
      >
    | ProtocolCommand<
          "command:secure-key-store:set",
          {
              key: string;
              value: string;
          },
          undefined
      >
    | ProtocolCommand<
          "command:secure-key-store:get",
          { key: string },
          {
              got?: string;
          }
      >
    | ProtocolCommand<
          "command:secure-key-store:delete",
          { key: string },
          {
              deleted: boolean;
          }
      >
    | ProtocolCommand<"command:history:undo", undefined, undefined>
    | ProtocolCommand<"command:history:redo", undefined, undefined>
    | ProtocolCommand<
          "command:scene:cancel-text-edit",
          undefined,
          { cancelled: boolean }
      >
    /**
     * Replaces the text of the active text edit in place, keeping the editor
     * open so the user can continue typing. `updated` is false when no text
     * edit is in progress.
     */
    | ProtocolCommand<
          "command:scene:update-text-edit",
          { text: string },
          { updated: boolean }
      >
    | ProtocolCommand<
          "command:scene:begin-text-edit",
          { drawdyElementId: string },
          { started: boolean }
      >
    | ProtocolCommand<
          "command:subscription:remove",
          {
              subscriptionId: string;
          },
          { removed: boolean }
      >
    | ScenePreviewCommand
    | ScenePhysicsCommand
    | CollaborationCommand
    | AuthCommand
    | WebcamCommand
    | MicrophoneCommand
    | DriverSubscription;

export type DriverCommandRequest = DistributiveOmit<DriverCommand, "res">;

export type DriverCommandResponse = DistributiveOmit<DriverCommand, "req">;

export type DriverCommandResponseFor<R extends DriverCommandRequest> =
    DistributiveOmit<Extract<DriverCommand, { type: R["type"] }>, "req">;
