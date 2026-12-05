// libs
// import { FaToggleOff, FaToggleOn } from "react-icons/fa6";
import { FaToggleOn } from "react-icons/fa";
import { TbLock } from "react-icons/tb";

// custom hooks
import useSettingsOption from "../../customHooks/useSettingsOption";
import useSpecialTheme from "../../customHooks/useSpecialTheme";

// constants
import { activeHoliday } from "../../constants/specialThemes";

// styles
import classes from "./styles.module.css";

export default function SettingsOption({ optionData }) {
  const { name, onlyFor } = optionData;
  const [isActiveLine, toggleDisabledLine] = useSettingsOption(optionData);
  const { isSpecialThemeActive } = useSpecialTheme();

  const isActiveOption =
    onlyFor === null || (isSpecialThemeActive && activeHoliday === onlyFor);

  return (
    <button
      disabled={!isActiveOption}
      onClick={toggleDisabledLine}
      className={`border ${classes.root}`}
    >
      <p className={classes.optionName}>{name}</p>

      {isActiveOption ? (
        <>
          {isActiveLine ? (
            <FaToggleOn size={50} className={classes.toggleActive} />
          ) : (
            <FaToggleOn size={50} className={classes.toggle} />
          )}
        </>
      ) : (
        <TbLock size={50} />
      )}
    </button>
  );
}
