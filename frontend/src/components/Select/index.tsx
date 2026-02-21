import type { FC } from "react";
import type { SelectProps } from "./types.ts";
import { Controller } from "react-hook-form";

const Select: FC<SelectProps> = ({ control, options, name, defaultValue }) => {
  return (
    <Controller
      control={control}
      defaultValue={defaultValue}
      render={({ field, fieldState: { error } }) => {
        return (
          <div>
            <select
              className="my-select"
              onChange={field.onChange}
              value={field.value}
            >
              {options.map((option, index) => {
                return (
                  <option key={`option-${index}`} value={option.value}>
                    {option.label}
                  </option>
                );
              })}
            </select>
            {error?.message && <label htmlFor={name}>{error?.message}</label>}
          </div>
        );
      }}
      name={name}
    />
  );
};

export default Select;
