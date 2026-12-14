// styles
import classes from "./styles.module.css";

export default function EmptyMessage({ text }) {
  return (
    <div className={classes.root}>
      <p className={classes.message}>{text}</p>
    </div>
  );
}
