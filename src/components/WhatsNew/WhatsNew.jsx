// utils
import formatVersion from "../../utils/formatVersion";
import dateFormat from "../../utils/dateFormat";

// classes
import UpdateItem from "../../classes/UpdateItem.class";

// constants
import updates from "../../constants/new";

// styles
import classes from "./styles.module.css";
import { Link } from "react-router-dom";

export default function WhatsNew({ updateWhatsNew }) {
  const { lastUpdateAt, version, update } = updates;
  const { list } = update;

  return (
    <div className={classes.root}>
      <div className={classes.container}>
        <h2 className={classes.updateTitle}>Թարմացում</h2>

        <div className={classes.content}>
          <div className={classes.info}>
            <h2>{formatVersion(version)}</h2>
            <p>{dateFormat(lastUpdateAt)}</p>
          </div>

          <div className={classes.updates}>
            {list.map((u, ind) => (
              <Update key={ind} data={u} />
            ))}
          </div>

          <div className={classes.buttonContainer}>
            <button className={classes.closeButton} onClick={updateWhatsNew}>
              լավ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Update({ data }) {
  const [type, content] = data;

  const listTypes = UpdateItem.listTypes;
  const isText = listTypes.text === type;
  const isLink = listTypes.link === type;
  const isImg = listTypes.img === type;

  if (isText) {
    return <p className={classes.text}>{content}</p>;
  }

  if (isLink) {
    const [link, title] = content;
    return (
      <Link className={classes.link} to={link}>
        {title}
      </Link>
    );
  }

  if (isImg) {
    return <img className={classes.img} src={content} alt="img" />;
  }
}
