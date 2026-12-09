import type { ChangeEvent } from "react";
import styles from "../../../../styles/components/ui/inputs.module.css";
import { getSettingString, useGroupSettings } from "../../../../hooks/useGroupSettings";

interface TextareaFieldProps {
  label: string;
  fieldName: string;
  description?: string;
  placeholder?: string;
  rows?: number;
  parser?: (value: string) => string;
}

const TextareaField = ({
  label,
  fieldName,
  description = "",
  placeholder = "Write here...",
  rows = 6,
  parser = (value) => value,
}: TextareaFieldProps) => {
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
      <textarea
        className={styles.textInput}
        placeholder={placeholder}
        value={getSettingString(settings, fieldName)}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
          handleChange(e.target.value)
        }
        id={fieldName}
        rows={rows}
      />
    </>
  );
};

export default TextareaField;
