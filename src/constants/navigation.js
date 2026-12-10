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
import { FaLink } from "react-icons/fa6";

// classes
import Nav from "../classes/Nav.class";

// constants
import ROUTES from "./routes";
import VERSIONS from "./versions";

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
    <FaStar size={40} />,
    <FiStar />,
    VERSIONS.EVENTS,
  ).main(),
  new Nav(
    ROUTES.GENERAL_INFO,
    <RiContactsFill />,
    <RiContactsLine />,
    VERSIONS.GENERAL_INFO,
  ).main(),
  new Nav(ROUTES.TASKS, <FaLink />).main(),
  new Nav(
    ROUTES.SETTINGS,
    <IoSettingsSharp />,
    <IoSettingsOutline />,
    VERSIONS.SETTINGS,
  ).main(),
];

export default NAVIGATION;
