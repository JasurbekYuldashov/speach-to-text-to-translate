import { useRef } from "react";
import { Socket } from "socket.io-client";
import { useSocketStatus } from "../store/useSocketStatus.ts";

interface IProps {
  socket: Socket;
  fromLang: string;
  toLang: string;
}

export const useAudio = ({ socket, fromLang, toLang }: IProps) => {
  const mediaRecorderRef = useRef<MediaRecorder | undefined>(undefined);
  const streamRef = useRef<MediaStream | undefined>(undefined);
  const intervalRef = useRef<number>(0);
  const analyserRef = useRef<AnalyserNode | undefined>(undefined);
  const { changeSocketStatus } = useSocketStatus();

  const isSilent = (): boolean => {
    if (!analyserRef.current) return true;
    const data = new Uint8Array(analyserRef.current.fftSize);
    analyserRef.current.getByteTimeDomainData(data);

    // Check if audio level is above threshold
    let sum = 0;
    for (let i = 0; i < data.length; i++) {
      const val = (data[i] - 128) / 128;
      sum += val * val;
    }
    const rms = Math.sqrt(sum / data.length);
    return rms < 0.01; // silence threshold, adjust as needed
  };

  const createRecorder = (stream: MediaStream): MediaRecorder => {
    const recorder = new MediaRecorder(stream, {
      mimeType: "audio/webm;codecs=opus",
    });
    const chunks: Blob[] = [];

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };

    recorder.onstop = () => {
      if (chunks.length > 0) {
        const blob = new Blob(chunks, { type: "audio/webm;codecs=opus" });
        socket.emit("audio:chunk", blob);
      }
    };

    return recorder;
  };

  const start = async () => {
    try {
      socket.connect();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      // Setup audio analyser for silence detection
      const audioCtx = new AudioContext();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 2048;
      source.connect(analyser);
      analyserRef.current = analyser;

      mediaRecorderRef.current = createRecorder(stream);
      mediaRecorderRef.current.start();

      socket.emit("audio:start", { fromLang, toLang });
      changeSocketStatus();

      intervalRef.current = setInterval(() => {
        if (isSilent()) {
          // Silence — stop recorder but DON'T send, just restart
          if (mediaRecorderRef.current?.state === "recording") {
            // Override onstop to skip sending
            mediaRecorderRef.current.onstop = () => {};
            mediaRecorderRef.current.stop();
          }
        } else {
          // Speech detected — stop (triggers send) and restart
          if (mediaRecorderRef.current?.state === "recording") {
            mediaRecorderRef.current.stop();
          }
        }
        mediaRecorderRef.current = createRecorder(stream);
        mediaRecorderRef.current.start();
      }, 2000);
    } catch (err) {
      console.error("Microphone access denied:", err);
    }
  };

  const stop = () => {
    clearInterval(intervalRef.current);
    if (mediaRecorderRef.current?.state === "recording") {
      mediaRecorderRef.current.stop();
    }
    streamRef.current?.getTracks().forEach((track) => track.stop());
    socket.emit("audio:stop");
    changeSocketStatus();
    setTimeout(() => socket.disconnect(), 1000);
  };

  return { start, stop };
};
