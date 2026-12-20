// libs
import { IoCloseOutline } from "react-icons/io5";
import { GoKebabHorizontal } from "react-icons/go";
// components
import NavLink from "../NavLink/NavLink";

// hooks
import useNavigation from "../../customHooks/useNavigation";

// constants
import NAVIGATION from "../../constants/navigation";

// styles
import classes from "./styles.module.css";

export default function Navigation({ isOpenSideMenu, setIsOpenSideMenu }) {
  const { mainNav, isHasRestNav, isHasActiveRestNav } = useNavigation();
  const filteredNavigation = NAVIGATION.filter((d) => !d.disabled && d.fastNav);

  const isShowBurgerMenu = isHasActiveRestNav;

  const panelStyles = {
    gridTemplateColumns: `repeat(${filteredNavigation.length + (isHasRestNav && isShowBurgerMenu && 1)}, 1fr)`,
  };

  const toggleMenu = () => {
    setIsOpenSideMenu((prev) => !prev);
  };

  return (
    <div className={classes.root}>
      <div className={classes.panel} style={panelStyles}>
        {mainNav.map((nav, ind) => (
          <NavLink key={ind} data={nav} />
        ))}

        {isHasRestNav && isShowBurgerMenu && (
          <button className={classes.menu} onClick={toggleMenu}>
            {isOpenSideMenu ? (
              <IoCloseOutline size={40} />
            ) : (
              <GoKebabHorizontal size={40} />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
