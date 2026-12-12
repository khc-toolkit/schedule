// libs
import { Outlet } from "react-router-dom";
import { useState } from "react";

// components
import Header from "../../components/Header";
import Snowfall from "../../components/Snowfall";
import Navigation from "../../components/Navigation";
import SideNavigation from "../../components/SideNavigation";
import WhatsNew from "../../components/WhatsNew";

// hooks
import useSettingsOption from "../../customHooks/useSettingsOption";
import useSpecialTheme from "../../customHooks/useSpecialTheme";
import useWhatsNew from "../../customHooks/useWhatsNew";

// constants
import SETTINGS from "../../constants/settings";

// styles
import classes from "./styles.module.css";

const { optionsValues } = SETTINGS;

export default function HomePage() {
  const [isHideSnowFall] = useSettingsOption(optionsValues.new_year_snowfall);
  const [isOpenSideMenu, setIsOpenSideMenu] = useState(false);
  const { isNewYear } = useSpecialTheme();
  const { isShowWhatsNew, updateWhatsNew } = useWhatsNew();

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

      {isShowWhatsNew && <WhatsNew updateWhatsNew={updateWhatsNew} />}
    </div>
  );
}
