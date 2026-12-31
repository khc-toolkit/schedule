// classes
import UpdateItem from "../classes/UpdateItem.class";

// constants
// import ROUTES from "../constants/routes";

const lastUpdateAt = "2026-12-31T10:34:42.293Z";

const updates = {
  lastUpdateAt,
  version: "1.27.2",
  update: new UpdateItem()
    .text(
      "Ավելացրել եմ տելեգրամի բոտ որպիսի միջոցառումից մի ժամ առաջ հիշացում ստանաս",
    )
    .link("https://web.telegram.org/a/#9045510763", "Բացել Telegram Bot"),
};

export default updates;
