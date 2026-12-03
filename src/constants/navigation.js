// libs
import { FiClock } from "react-icons/fi";
import { FaClock } from "react-icons/fa6";
import { BsCalendar4Week, BsCalendar2WeekFill } from "react-icons/bs";
import { GoCommandPalette } from "react-icons/go";
import { FiStar } from "react-icons/fi";
import { FaStar } from "react-icons/fa6";
import { IoSettingsOutline, IoSettingsSharp } from "react-icons/io5";
import { RiContactsLine } from "react-icons/ri";
import { RiContactsFill } from "react-icons/ri";

// constants
import ROUTES from "./routes";
import VERSIONS from "./versions";

class Nav {
  constructor(route, icon, iconActive, version = null) {
    this.route = route;
    this.icon = icon;
    this.iconActive = iconActive;
    this.version = version;
    this.disabled = false;
    this.fastNav = false;
  }

  disable() {
    this.disabled = true;
    return this;
  }

  main() {
    this.fastNav = true;
    return this;
  }
}

const NAVIGATION = [
  new Nav(ROUTES.SCHEDULE, <FaClock />, <FiClock />).disable(),
  new Nav(
    ROUTES.SCHEDULE_WEEK,
    <BsCalendar2WeekFill size={36} />,
    <BsCalendar4Week size={36} />,
  ).disable(),
  new Nav(ROUTES.PRACTICE, <GoCommandPalette />).disable(),
  new Nav(
    ROUTES.EVENTS,
    <FaStar size={41} />,
    <FiStar />,
    VERSIONS.EVENTS,
  ).main(),
  new Nav(
    ROUTES.GENERAL_INFO,
    <RiContactsFill />,
    <RiContactsLine />,
    VERSIONS.GENERAL_INFO,
  ).main(),
  new Nav(
    ROUTES.SETTINGS,
    <IoSettingsSharp />,
    <IoSettingsOutline />,
    VERSIONS.SETTINGS,
  ).main(),
];

// TODO: implement logic for Navigation component where showing main nam links and other all in menu

export default NAVIGATION;
