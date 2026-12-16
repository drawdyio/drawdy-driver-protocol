import { ProtocolCommand } from "./base";

export type MicrophoneSamplesMessage = {
    type: "samples";
    /** Mono PCM, each sample from -1 to 1. */
    samples: Float32Array;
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
          {
              /**
               * The rate the samples are resampled to, a whole number from
               * 8000 to 48000. The microphone's own rate when left out.
               */
              sampleRate?: number;
          },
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
