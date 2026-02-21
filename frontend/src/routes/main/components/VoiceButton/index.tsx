import Button from "../../../../components/Button";
import type { IProps } from "./types.ts";
import { useAudio } from "../../../../hooks/useAudio.ts";
import { useSocketStatus } from "../../../../store/useSocketStatus.ts";

const VoiceButton = ({ socket, fromLang, toLang }: IProps) => {
  const { start, stop } = useAudio({ socket, fromLang, toLang });
  const { connected } = useSocketStatus();
  return (
    <div>
      <Button onClick={!connected ? start : stop}>
        {connected ? "⏹ Stop" : "🎙 Stream"}
      </Button>
    </div>
  );
};

export default VoiceButton;
