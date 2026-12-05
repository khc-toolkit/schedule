// constants
import ROUTES from "../constants/routes";

const lastUpdateAt = "2026-12-03T18:43:31.178Z";

export const listTypes = {
  text: "text",
  img: "img",
  link: "link",
};

const updates = {
  lastUpdateAt,
  versions: [
    {
      version: "1.24.0",
      list: [[listTypes.text, "Հատուկ թեմա միացնելու հնարավորություն"]],
    },

    {
      version: "1.23.0",
      list: [
        [listTypes.text, "Ծրագիրն անցել է միջոցառումների ռեժիմի"],
        [
          listTypes.text,
          "Բարելավվել է «Ընդհանուր ինֆո» և «Կարգավորումներ» էջերի UI/UX-ը",
        ],
        [
          listTypes.text,
          "Տվյալների էջում ավելացվել է չօգտագործվող տվյալները ջնջելու հնարավորություն",
        ],
      ],
    },

    {
      version: "1.22.1",
      list: [
        [
          listTypes.text,
          "Ավելացվել է անհատական աշխատանքների համար նախատեսված էջ",
        ],
        [listTypes.link, [ROUTES.TASKS, "Բացել էջը"]],
      ],
    },
  ],
};

export default updates;
