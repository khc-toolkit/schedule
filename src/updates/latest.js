// classes
import UpdateItem from "../classes/UpdateItem.class";

// constants
// import ROUTES from "../constants/routes";

const lastUpdateAt = "2026-12-11T12:12:53.681Z";

export const listTypes = {
  text: "text",
  img: "img",
  link: "link",
};

const updates = {
  lastUpdateAt,
  versions: [
    new UpdateItem("1.26.0")
      .text("Թարմացվել է ծրագրի ամբողջ դիզայնը")
      .text("Փոքրացել են էջերի անվանումները")
      .text("Հիմնական թեման բաց գույների մեջ է")
      .text(
        "Անհատական աշխատանքների էջում ավելացվել է պատկերակ և լավացվել է ընդհանուր դիզայնը",
      )
      .text("Միջոցառումների էջում ցուցակը փոխելու սեղմակը իջացվել է ներքևի մաս")
      .text("Փոքրացել են նավիգացիայի պատկերակները"),
    new UpdateItem("1.25.0").text(
      "Հնարավորություն նշել անհատական առաջադրանքը վորպես ավարտված",
    ),
    new UpdateItem("1.24.0").text("Հատուկ թեմա միացնելու հնարավորություն"),
  ],
};

export default updates;
