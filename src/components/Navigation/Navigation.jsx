// libs
import { IoMenu } from "react-icons/io5";
import { IoCloseOutline } from "react-icons/io5";

// components
import NavLink from "../NavLink/NavLink";

// constants
import appModes, { defaultMode } from "../../constants/appModes";
import NAVIGATION from "../../constants/navigation";

// styles
import classes from "./styles.module.css";

export default function Navigation({ isOpenSideMenu, setIsOpenSideMenu }) {
  const isScheduleMode = defaultMode === appModes.SCHEDULE;
  const isPracticeMode = defaultMode === appModes.PRACTICE;

  const filteredNavigation = NAVIGATION.filter((d) => !d.disabled);

  const panelStyles = {
    gridTemplateColumns: `repeat(${filteredNavigation.length + 1}, 1fr)`,
  };

  const toggleMenu = () => {
    setIsOpenSideMenu((prev) => !prev);
  };

  return (
    <div className={classes.root}>
      <div className={classes.panel} style={panelStyles}>
        {filteredNavigation.map((nav, ind) => (
          <NavLink key={ind} data={nav} />
        ))}

        <button className={classes.menu} onClick={toggleMenu}>
          {isOpenSideMenu ? <IoCloseOutline size={50} /> : <IoMenu size={40} />}
        </button>
      </div>
    </div>
  );
}
