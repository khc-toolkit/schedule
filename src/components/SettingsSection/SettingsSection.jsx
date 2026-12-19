// components
import SettingsOption from "../SettingsOption";

// constants
import { optionsValues } from "../../constants/settings";

// styles
import classes from "./styles.module.css";

export default function SettingsSection({ data }) {
  const [title, options] = data;

  return (
    <div className={classes.root}>
      <h3 className={classes.title}>{title}</h3>

      <div className={classes.options}>
        {options.map((optionKey) => (
          <SettingsOption
            optionData={optionsValues[optionKey]}
            key={optionKey}
          />
        ))}
      </div>
    </div>
  );
}
