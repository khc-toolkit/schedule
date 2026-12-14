// libs
import { MdToday } from "react-icons/md";
import { MdPlace } from "react-icons/md";
import { IoIosTimer } from "react-icons/io";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";

// utils
import dateFormat from "../../utils/dateFormat";
import timeFormat from "../../utils/timeFormat";

// styles
import classes from "./styles.module.css";

export default function EventCard({ data }) {
  const { title, place, date, isPrev, isExam, isDiploma, availableBefore } =
    data;

  const dateStarted = new Date(date);
  const dateEnded = new Date(availableBefore);
  const currentDate = new Date();

  const isStarted = currentDate - dateStarted > 0;
  const isFinished = currentDate - dateEnded > 0;
  const isFinishedAndNotPrev = isStarted && isFinished && !isPrev;

  if (isFinishedAndNotPrev) return;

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
              <p>Մնաց {timeFormat(date)}</p>
            )}
          </div>
        )}

        {isExam && (
          <p className={`${classes.tip} ${classes.tipExam}`}>Քննություն</p>
        )}

        {isDiploma && <p className={classes.tip}>Դիպլոմային</p>}
      </div>

      <p className={classes.title}>{title}</p>

      {place && (
        <div className={`${classes.place} ${classes.withIcon}`}>
          <MdPlace />
          <p>{place}</p>
        </div>
      )}

      <div className={classes.dates}>
        {date && (
          <div className={`${classes.date} ${classes.withIcon}`}>
            <MdToday />
            <p>{dateFormat(date, false, false)}</p>
          </div>
        )}

        {availableBefore && (
          <>
            <MdOutlineKeyboardDoubleArrowRight />
            <div className={`${classes.date} ${classes.withIcon}`}>
              <MdToday />
              <p>
                {availableBefore && dateFormat(availableBefore, false, false)}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
