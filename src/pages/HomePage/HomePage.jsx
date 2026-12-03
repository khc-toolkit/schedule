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

// config
import SETTINGS from "../../constants/settings";

// styles
import classes from "./styles.module.css";

const { optionsValues } = SETTINGS;

export default function HomePage() {
  const [isHideSnowFall] = useSettingsOption(optionsValues.new_year_snowfall);
  const [isOpenSideMenu, setIsOpenSideMenu] = useState(false);

  return (
    <div className={classes.root}>
      <Header />

      <div
        style={{
          scale: isOpenSideMenu ? 0.95 : 1,
          transition: ".4s",
          filter: isOpenSideMenu && "blur(5px)",
          maxHeight: "100dvh",
          overflow: isOpenSideMenu ? "hidden" : "auto",
        }}
      >
        <Outlet />
      </div>

      <Navigation
        isOpenSideMenu={isOpenSideMenu}
        setIsOpenSideMenu={setIsOpenSideMenu}
      />

      {!isHideSnowFall && <Snowfall />}
      <SideNavigation
        isOpenSideMenu={isOpenSideMenu}
        setIsOpenSideMenu={setIsOpenSideMenu}
      />
    </div>
  );
}
