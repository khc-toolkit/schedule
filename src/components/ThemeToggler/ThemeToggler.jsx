// hooks
import useRedux from "../../customHooks/useRedux";

// styles
import classes from "./styles.module.css";

export default function ThemeToggler() {
  const [themeSliceData, dispatch] = useRedux("themeSlice");
  const { theme } = themeSliceData;
  // TODO: theme

  return <div className={classes.root}>{theme}</div>;
}
