// libs
import { Link, useLocation } from "react-router-dom";

// components
import NotificationCircle from "../NotificationCircle";

// custom hooks
import useVersion from "../../customHooks/useVersion";
import useSpecialTheme from "../../customHooks/useSpecialTheme";

// constants
import routeTitles from "../../constants/routesTitles";

// styles
import classes from "./styles.module.css";

export default function NavLink({ data }) {
  const { route, icon, iconActive, version } = data;
  const { pathname } = useLocation();
  const { isNewYear } = useSpecialTheme();

  const [isUpdated, update] = useVersion(version?.key, version?.version);

  const isActiveRouter = pathname === route;

  return (
    <div className={classes.root}>
      <Link
        to={route}
        className={`${classes.link} ${isActiveRouter && classes.activeTab} ${isActiveRouter && isNewYear && classes.activeTab_newYear}`}
        onClick={isUpdated && update}
      >
        {isActiveRouter ? icon : iconActive || icon}
      </Link>

      <p className={classes.title}>{routeTitles[route]}</p>
      {isUpdated && <NotificationCircle />}
    </div>
  );
}
