// libs
import { MdToday } from "react-icons/md";
import { MdPlace } from "react-icons/md";
import { IoIosTimer } from "react-icons/io";
import { CgSandClock } from "react-icons/cg";
// utils
import dateFormat from "../../utils/dateFormat";
import timeFormat from "../../utils/timeFormat";
import timerFormatWithTitle from "../../utils/timerFormatWithTitle";

// styles
import classes from "./styles.module.css";

export default function EventCard({ data }) {
  const {
    title,
    place,
    date,
    isPrev,
    isExam,
    isDiploma,
    isShowDuration,
    availableBefore,
  } = data;

  const dateStarted = new Date(date);
  const dateEnded = new Date(availableBefore);
  const currentDate = new Date();

  const isStarted = currentDate - dateStarted > 0;
  const isFinished = currentDate - dateEnded > 0;
  const isFinishedAndNotPrev = isStarted && isFinished && !isPrev;

  if (isFinishedAndNotPrev) return;

  const duration = timerFormatWithTitle(
    (new Date(availableBefore) - new Date(date)) / 1000,
  );

  return (
    <div className={classes.root}>
      <div className={classes.tips}>
        {!isPrev && (
          <div
            className={`${classes.tip} ${classes.tipTimer} ${isStarted && classes.startedTimer}`}
          >
            <IoIosTimer />
            {isStarted ? (
              <div className={classes.timeNow}>
                <p>Հիմա</p>
                {availableBefore && (
                  <p>( կտևի ևս {timeFormat(availableBefore)} )</p>
                )}
              </div>
            ) : (
              <p>
                Մնաց{" "}
                {timerFormatWithTitle((new Date(date) - Date.now()) / 1000)}
              </p>
            )}
          </div>
        )}

        {isExam && (
          <p
            className={`${classes.tip} ${classes.tipExam} ${isFinished && classes.tipExamFinished}`}
          >
            Քննություն
          </p>
        )}

        {isDiploma && <p className={classes.tip}>Դիպլոմային</p>}
      </div>

      <p className={classes.title}>{title}</p>

      {place && (
        <div className={classes.place}>
          <MdPlace />
          <p>{place}</p>
        </div>
      )}

      <div className={classes.dates}>
        {date && (
          <div className={classes.date}>
            <MdToday />
            <p>{dateFormat(date, false, false)}</p>
          </div>
        )}

        {isShowDuration && (
          <p className={classes.duration}>
            <CgSandClock /> {duration}
          </p>
        )}
      </div>
    </div>
  );
}
