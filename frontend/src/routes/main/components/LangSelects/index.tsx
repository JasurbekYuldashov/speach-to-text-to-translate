import type { LangSelectsProps } from "./types.ts";
import Select from "../../../../components/Select";
import { Lang } from "../../../../types/langs.ts";

const options = [
  { label: "English", value: Lang.EN },
  { label: "Uzbek", value: Lang.UZ },
];

const LangSelect = ({ control }: LangSelectsProps) => {
  return (
    <div className="flex gap-8">
      <Select
        options={options}
        control={control}
        name="fromLang"
        defaultValue={Lang.EN}
      />
      --
      <Select
        options={options}
        control={control}
        name="toLang"
        defaultValue={Lang.UZ}
      />
    </div>
  );
};

export default LangSelect;
