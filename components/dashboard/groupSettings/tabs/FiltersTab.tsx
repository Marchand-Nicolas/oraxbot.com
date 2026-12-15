import styles from "../../../../styles/dashboard/OwnedGroup.module.css";
import { t } from "../../../../utils/i18n";
import Filters from "../settings/filters";

const FiltersTab = () => {
  return (
    <div className={styles.settingsContainer}>
      <div className={styles.singleColumnCard}>
        <h3 className={styles.sectionTitle}>
          {t("groupSettings.messageFiltering")}
        </h3>

        <div className={styles.settingItem}>
          <Filters />
        </div>
      </div>
    </div>
  );
};

export default FiltersTab;
