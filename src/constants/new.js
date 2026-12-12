// classes
import UpdateItem from "../classes/UpdateItem.class";

// constants
// import ROUTES from "../constants/routes";

const lastUpdateAt = "2026-12-12T19:38:33.892Z";

const updates = {
  lastUpdateAt,
  version: "1.26.0",
  update: new UpdateItem()
    .text("Թարմացվել է ծրագրի ամբողջ դիզայնը")
    .text("Փոքրացել են էջերի անվանումները")
    .text("Հիմնական թեման բաց գույների մեջ է")
    .text(
      "Անհատական աշխատանքների էջում ավելացվել է պատկերակ և լավացվել է ընդհանուր դիզայնը",
    )
    .text("Միջոցառումների էջում ցուցակը փոխելու սեղմակը իջացվել է ներքևի մաս")
    .text("Փոքրացել են նավիգացիայի պատկերակները"),
};

export default updates;
