// styles
import classes from "./styles.module.css";

export default function DoubleEventChanger({
  isWaitingEvent,
  setIsWaitingEvent,
}) {
  const onClick = () => setIsWaitingEvent((prev) => !prev);

  return (
    <button className={classes.root} onClick={onClick}>
      <p className={classes.statusText}>Ակնկալվող</p>
      <p className={classes.statusText}>Ավարտված</p>

      <div
        className={`${classes.active} ${!isWaitingEvent && classes.right}`}
      ></div>
    </button>
  );
}
