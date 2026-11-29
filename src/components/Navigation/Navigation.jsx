// components
import NavLink from "../NavLink/NavLink";

// constants
import appModes, { defaultMode } from "../../constants/appModes";
import NAVIGATION from "../../constants/navigation";

// styles
import classes from "./styles.module.css";

export default function Navigation() {
  const isScheduleMode = defaultMode === appModes.SCHEDULE;
  const isPracticeMode = defaultMode === appModes.PRACTICE;

  const panelStyles = {
    gridTemplateColumns: `repeat(${NAVIGATION.length}, 1fr)`,
  };

  return (
    <div className={classes.root}>
      <div className={classes.panel} style={panelStyles}>
        {NAVIGATION.map((nav, ind) => (
          <NavLink key={ind} data={nav} />
        ))}
      </div>
    </div>
  );
}
