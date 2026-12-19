// hooks
import useSettingsOption from "./useSettingsOption";

// constants
import SPECIAL_THEMES, { activeHoliday } from "../constants/specialThemes";
import { optionsValues } from "../constants/settings";

export default function useSpecialTheme() {
  const [isShowSpecialTheme] = useSettingsOption(optionsValues.specialTheme);

  const isHoliday = activeHoliday !== SPECIAL_THEMES.default;
  const isSpecialThemeActive = isHoliday && isShowSpecialTheme;
  const isNewYear =
    isSpecialThemeActive && activeHoliday === SPECIAL_THEMES.newYear;

  return {
    isSpecialThemeActive,
    isNewYear,
  };
}
