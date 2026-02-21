import LangSelect from "./components/LangSelects";
import { useForm } from "react-hook-form";
import VoiceButton from "./components/VoiceButton";
import { useSocket } from "../../hooks/useSocket.ts";
import Messages from "./components/Messages";

const MainPage = () => {
  const form = useForm();

  const socket = useSocket();
  const data = form.watch();
  return (
    <div className="main-page">
      <LangSelect control={form.control} />
      <VoiceButton
        socket={socket}
        fromLang={data.fromLang}
        toLang={data.toLang}
      />

      <Messages socket={socket} />
    </div>
  );
};

export default MainPage;
