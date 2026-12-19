// libs
import { Link } from "react-router-dom";
import { GrStorage } from "react-icons/gr";
import { RiArrowRightWideFill } from "react-icons/ri";

// components
import SettingsSection from "../../components/SettingsSection";

// utils
import dividedSettingsToCategories from "../../utils/dividedSettingsToCategories";

// constants
import routes from "../../constants/routes";
import { optionsKeys } from "../../constants/settings";

// styles
import classes from "./styles.module.css";

export default function SettingsPage() {
  const options = dividedSettingsToCategories(optionsKeys);

  return (
    <div className={classes.root}>
      {options.map((settings, ind) => (
        <SettingsSection data={settings} key={ind} />
      ))}

      <Link to={routes.STORAGE} className={`${classes.link}`}>
        <div className={classes.leftSection}>
          <GrStorage size="1.8rem" />
          <p>Տվյալներ</p>
        </div>

        <RiArrowRightWideFill color="#afafaf" size="2rem" />
      </Link>
    </div>
  );
}
