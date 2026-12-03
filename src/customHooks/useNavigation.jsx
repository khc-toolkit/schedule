// constants
import NAVIGATION from "../constants/navigation";

export default function useNavigation() {
  const mainNav = NAVIGATION.filter((d) => !d.disabled && d.fastNav);
  const restNav = NAVIGATION.filter((d) => !d.fastNav);

  const isHasRestNav = restNav.length > 0;
  let isHasActiveRestNav = false;

  restNav.forEach((item) => {
    if (!item.disabled) {
      isHasActiveRestNav = true;
    }
  });

  return { mainNav, restNav, isHasRestNav, isHasActiveRestNav };
}
