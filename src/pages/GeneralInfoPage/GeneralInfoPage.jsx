// libs
import { Link } from "react-router-dom";
import { LiaChalkboardTeacherSolid } from "react-icons/lia";
import { LuBookText } from "react-icons/lu";
import { RiTelegram2Fill } from "react-icons/ri";
import { RiArrowRightWideFill } from "react-icons/ri";

// constants
import ROUTES from "../../constants/routes";

// styles
import classes from "./styles.module.css";

export default function GeneralInfoPage() {
  return (
    <div className={classes.root}>
      <div className={classes.links}>
        <Link className={`${classes.link}`} to={ROUTES.LECTURES}>
          <div className={classes.leftSection}>
            <LiaChalkboardTeacherSolid size="1.8rem" />
            <p>Դասախոսներ</p>
          </div>
          <RiArrowRightWideFill color="#595E6D" size="1.3rem" />
        </Link>

        <Link className={`${classes.link}`} to={ROUTES.WEEK_ITEMS_COUNT}>
          <div className={classes.leftSection}>
            <LuBookText size="1.8rem" />
            <p>Շաբաթական դասաժամերի քանակ</p>
          </div>
          <RiArrowRightWideFill color="#595E6D" size="1.5rem" />
        </Link>
      </div>

      <div className={classes.telegramContainer}>
        <Link
          to={"https://t.me/+yX4R8wff6PQxOTIy"}
          target="_blank"
          className={`${classes.telegram}`}
        >
          <RiTelegram2Fill size="1.8rem" />
          <span>Telegram</span>
        </Link>

        <p className={classes.tip}>
          Միացեք պաշտոնական Telegram ալիքին՝ արագ ծանուցումներ ստանալու համար։
        </p>
      </div>
    </div>
  );
}
