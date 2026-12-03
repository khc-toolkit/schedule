// constants
import NAVIGATION from "../../constants/navigation";
import routeTitles from "../../constants/routesTitles";

// styles
import classes from "./styles.module.css";

export default function SideNavigation({ isOpenSideMenu, setIsOpenSideMenu }) {
  return (
    <div className={`${classes.root} ${isOpenSideMenu && classes.active}`}>
      {NAVIGATION.map((nav, ind) => (
        <div key={ind} className={classes.link}>
          {nav.iconActive || nav.icon}
          <p>{routeTitles[nav.route]}</p>
        </div>
      ))}
    </div>
  );
}
