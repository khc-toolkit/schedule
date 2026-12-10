// constants
// import ROUTES from "../constants/routes";

const lastUpdateAt = "2026-12-10T14:37:58.912Z";

export const listTypes = {
  text: "text",
  img: "img",
  link: "link",
};

const updates = {
  lastUpdateAt,
  versions: [
    {
      version: "1.25.0",
      list: [
        [
          listTypes.text,
          "Հնարավորություն նշել անհատական առաջադրանքը վորպես ավարտված",
        ],
      ],
    },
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
  ],
};

export default updates;
