import { useEffect, type ReactNode } from "react";
import styles from "../../../../styles/components/dashboard/groupSettings/settings.module.css";
import { useGroupSettings } from "../../../../hooks/useGroupSettings";

interface CheckboxFieldProps {
  label: string;
  fieldName: string;
  description?: ReactNode;
  forceUnchecked?: boolean;
  onBeforeEnable?: () => boolean | Promise<boolean>;
  labelAdornment?: ReactNode;
}

const CheckboxField = ({
  label,
  fieldName,
  description = "",
  forceUnchecked = false,
  onBeforeEnable,
  labelAdornment,
}: CheckboxFieldProps) => {
  const { settings, saveSetting } = useGroupSettings();
  const storedValue = !!settings[fieldName];
  const isChecked = forceUnchecked ? false : storedValue;

  // A field forced off (e.g. translation without Orax Plus) is cleared
  // server-side as well.
  useEffect(() => {
    if (forceUnchecked && storedValue) saveSetting(fieldName, false);
  }, [forceUnchecked, storedValue, saveSetting, fieldName]);

  const handleToggle = async () => {
    const newValue = !isChecked;

    if (newValue && onBeforeEnable && !(await onBeforeEnable())) return;

    saveSetting(fieldName, newValue);
  };

  return (
    <>
      <label className={styles.checkboxLabel}>
        <input
          type="checkbox"
          checked={isChecked}
          onChange={handleToggle}
          className={styles.checkboxInput}
        />
        <strong className={styles.checkboxLabelText}>
          {label}
          {labelAdornment}
        </strong>
      </label>
      {description && <label>{description}</label>}
    </>
  );
};

export default CheckboxField;
