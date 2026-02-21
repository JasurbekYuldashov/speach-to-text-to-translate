import OpenAI, { toFile } from "openai";
import { getTranscriptionPrompt, Langs } from "../constants/langs";
import { Socket } from "socket.io";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const translateService = async (
  data: { fromLang: string; toLang: string },
  audio: Buffer | Blob,
  socket: Socket,
): Promise<string> => {
  // Convert Buffer/Blob to a File object OpenAI SDK accepts
  const file = await toFile(audio, "audio.webm", { type: "audio/webm" });

  // 1. Transcribe
  const transcription = await openai.audio.transcriptions.create({
    file,
    model: "whisper-1",
    prompt: getTranscriptionPrompt(data.fromLang),
  });

  console.log("Transcribed:", transcription.text);
  socket.emit("transcription", transcription.text);
  // 2. Translate
  const translation = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `Translate from ${data.fromLang} to ${data.toLang}. Return ONLY the translated text.`,
      },
      { role: "user", content: transcription.text },
    ],
  });
  socket.emit("translation", translation.choices[0].message.content);
  return translation.choices[0].message.content?.trim() || "";
};
