// libs
import { Link } from "react-router-dom";
import { GrStorage } from "react-icons/gr";
import { RiArrowRightWideFill } from "react-icons/ri";

// components
import SettingsOption from "../../components/SettingsOption";

// constants
import routes from "../../constants/routes";
import SETTINGS from "../../constants/settings";

// styles
import classes from "./styles.module.css";

export default function SettingsPage() {
  const { optionsValues, optionsKeys } = SETTINGS;

  return (
    <div className={classes.root}>
      <div className={classes.options}>
        {optionsKeys.map((optionKey) => (
          <SettingsOption
            optionData={optionsValues[optionKey]}
            optionKey={optionKey}
            key={optionKey}
          />
        ))}
      </div>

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
