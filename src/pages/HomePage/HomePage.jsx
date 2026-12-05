// libs
import { Outlet } from "react-router-dom";
import { useState } from "react";

// components
import Header from "../../components/Header";
import Snowfall from "../../components/Snowfall";
import Navigation from "../../components/Navigation";
import SideNavigation from "../../components/SideNavigation";

// hooks
import useSettingsOption from "../../customHooks/useSettingsOption";
import useSpecialTheme from "../../customHooks/useSpecialTheme";

// config
import SETTINGS from "../../constants/settings";

// styles
import classes from "./styles.module.css";

const { optionsValues } = SETTINGS;

export default function HomePage() {
  const [isHideSnowFall] = useSettingsOption(optionsValues.new_year_snowfall);
  const [isOpenSideMenu, setIsOpenSideMenu] = useState(false);
  const { isNewYear } = useSpecialTheme();

  return (
    <div className={classes.root}>
      <Header />

      <Outlet />

      <Navigation
        isOpenSideMenu={isOpenSideMenu}
        setIsOpenSideMenu={setIsOpenSideMenu}
      />

      {isNewYear && !isHideSnowFall && <Snowfall />}
      <SideNavigation
        isOpenSideMenu={isOpenSideMenu}
        setIsOpenSideMenu={setIsOpenSideMenu}
      />
    </div>
  );
}
