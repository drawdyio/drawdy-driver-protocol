import { ProtocolCommand } from "./base";

export type MicrophoneSamplesMessage = {
    type: "samples";
    /** Mono PCM, each sample from -1 to 1. */
    samples: Float32Array;
    /** The browser's audio rate in Hz. It differs between devices. */
    sampleRate: number;
};

export type MicrophoneCancelMessage = {
    type: "cancel";
};

export type MicrophonePortMessage =
    MicrophoneSamplesMessage | MicrophoneCancelMessage;

export type MicrophoneSamplesPort = Omit<
    MessagePort,
    "onmessage" | "addEventListener"
> & {
    onmessage:
        | ((this: MessagePort, ev: MessageEvent<MicrophonePortMessage>) => void)
        | null;
    addEventListener(
        type: "message",
        listener: (
            this: MessagePort,
            ev: MessageEvent<MicrophonePortMessage>
        ) => void,
        options?: boolean | AddEventListenerOptions
    ): void;
};

export type MicrophoneNotAvailableReason = "no-microphone" | "in-use";

export type MicrophoneCommand =
    | ProtocolCommand<
          "command:microphone:start-stream",
          undefined,
          | {
                port?: never;
                notAvailableReason: MicrophoneNotAvailableReason;
            }
          | {
                notAvailableReason?: never;
                port: MicrophoneSamplesPort;
            }
      >
    | ProtocolCommand<"command:microphone:end-stream", undefined, undefined>;
