// constants
import NAVIGATION from "../../constants/navigation";
import routeTitles from "../../constants/routesTitles";

// styles
import classes from "./styles.module.css";

export default function SideNavigation({ isOpenSideMenu, setIsOpenSideMenu }) {
  return (
    <div className={`${classes.root} ${isOpenSideMenu && classes.active}`}>
      <div className={classes.links}>
        {NAVIGATION.map((nav, ind) => (
          <div key={ind}>
            {nav.iconActive}
            <p>{routeTitles[nav.route]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
