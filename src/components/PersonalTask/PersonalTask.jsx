// libs
import { Link } from "react-router-dom";

// assets
import googleDriveImg from "../../assets/img/google_drive.png";

// styles
import classes from "./styles.module.css";

export default function PersonalTask({ data, doneTask, undoneTask }) {
  // TODO: use drive and done button icon design using personal_ui.png

  const { id, title, link, shouldOnline, isDone } = data;

  const doneTaskHandler = () => {
    doneTask(id);
  };

  const undoneTaskHandler = () => {
    undoneTask(id);
  };

  return (
    <div className={`${classes.root} ${isDone && classes.rootDone}`}>
      <h3 className={classes.title}>{title}</h3>

      {!isDone && (
        <>
          {link ? (
            <Link to={link} target="_blank" className={classes.driveLink}>
              <img
                src={googleDriveImg}
                alt="drive-logo"
                className={classes.driveIcon}
              />
              <span>Google Drive</span>
            </Link>
          ) : (
            <div className={classes.notReady}>
              <p>Պատրաստ չի</p>
            </div>
          )}

          {shouldOnline && (
            <div className={classes.sendOnline}>
              <p>Ուղարկում ենք օնլայն</p>
            </div>
          )}
        </>
      )}

      {id !== 1 && (
        <button
          onClick={isDone ? undoneTaskHandler : doneTaskHandler}
          className={`${classes.statusButton} ${isDone && classes.statusButton_done}`}
        >
          {isDone ? "Հետ բերել" : "Ավարտել"}
        </button>
      )}
    </div>
  );
}
