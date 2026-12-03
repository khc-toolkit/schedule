// libs
import { Fragment } from "react/jsx-runtime";
import { Link } from "react-router-dom";

// hooks
import useNavigation from "../../customHooks/useNavigation";

// constants
import routeTitles from "../../constants/routesTitles";

// styles
import classes from "./styles.module.css";

export default function SideNavigation({ isOpenSideMenu, setIsOpenSideMenu }) {
  const { restNav } = useNavigation();

  const closeHandler = () => {
    setIsOpenSideMenu(false);
  };

  return (
    <div className={`${classes.root} ${isOpenSideMenu && classes.active}`}>
      {restNav.map((nav, ind) => (
        <Fragment key={ind}>
          {nav.disabled ? (
            <div className={`${classes.link} ${classes.disabled}`}>
              {nav.iconActive || nav.icon}
              <p>{routeTitles[nav.route]}</p>
            </div>
          ) : (
            <Link
              to={nav.route}
              className={classes.link}
              onClick={closeHandler}
            >
              {nav.iconActive || nav.icon}
              <p>{routeTitles[nav.route]}</p>
            </Link>
          )}
        </Fragment>
      ))}
    </div>
  );
}
