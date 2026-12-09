import type { ChangeEvent } from "react";
import TextInput from "../../../ui/textInput";
import { getSettingString, useGroupSettings } from "../../../../hooks/useGroupSettings";

interface TextFieldProps {
  label: string;
  fieldName: string;
  description?: string;
  placeholder?: string;
  parser?: (value: string) => string;
}

const TextField = ({
  label,
  fieldName,
  description = "",
  placeholder = "Enter text here...",
  parser = (value) => value, // Default parser (no transformation)
}: TextFieldProps) => {
  const { settings, saveSetting } = useGroupSettings();

  const handleChange = (rawValue: string) => {
    saveSetting(fieldName, parser(rawValue));
  };

  return (
    <>
      <label>
        <strong>{label}</strong>
      </label>
      {description && <label>{description}</label>}
      <TextInput
        placeholder={placeholder}
        value={getSettingString(settings, fieldName)}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          handleChange(e.target.value)
        }
        id={fieldName}
      />
    </>
  );
};

export default TextField;
