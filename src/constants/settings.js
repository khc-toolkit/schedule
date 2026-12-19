// constants
import SPECIAL_THEMES from "./specialThemes";

const sections = {
  general: "Ընդհանուր",
  specialTheme: "Հատուկ թեմա",
};

export const optionsValues = {
  specialTheme: {
    name: "Հատուկ թեմա",
    defaultValue: true,
    key: "s_specialTheme",
    onlyFor: null,
    section: sections.general,
  },

  lessonIconsDisabled: {
    name: "Թաքցնել պատկերակները դասի քարտում",
    defaultValue: false,
    key: "s_lessonIconsDisabled",
    onlyFor: null,
    section: sections.general,
  },

  new_year_lights: {
    name: "Անջատել լույսը",
    defaultValue: false,
    key: "s_ny_lights",
    onlyFor: SPECIAL_THEMES.newYear,
    section: sections.specialTheme,
  },

  new_year_snowfall: {
    name: "Անջատել ձյունը",
    defaultValue: false,
    key: "s_ny_snowfall",
    onlyFor: SPECIAL_THEMES.newYear,
    section: sections.specialTheme,
  },

  // notMergeLessonNumbers: { // for practice mode
  //   name: "Լսարանի թվերը անջատ ցույց տալ",
  //   defaultValue: true,
  //   key: "s_notMergeLessonNumbers",
  //   section: sections.general
  // },
};

export const optionsKeys = Object.keys(optionsValues);
