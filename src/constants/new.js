// classes
import UpdateItem from "../classes/UpdateItem.class";

// constants
// import ROUTES from "../constants/routes";

const lastUpdateAt = "2026-12-15T17:54:49.856Z";

const updates = {
  lastUpdateAt,
  version: "1.27.0",
  update: new UpdateItem()
    .text("Ավելացվել է մուգ թեմա")
    .text(
      "Եթե անջատած է հատուկ թեման՝ ծրագիրը ընտրում է մուգ կամ բաց թեման կախված սարքից",
    )
    .text("Թաքցվել է անհատական առաջադրանքի էջը"),
};

export default updates;
