// constants
import SPECIAL_THEMES from "./specialThemes";

const optionsValues = {
  specialTheme: {
    name: "Հատուկ թեմա",
    defaultValue: true,
    key: "s_specialTheme",
    onlyFor: null,
  },

  lessonIconsDisabled: {
    name: "Թաքցնել պատկերակները դասի քարտում",
    defaultValue: false,
    key: "s_lessonIconsDisabled",
    onlyFor: null,
  },

  new_year_lights: {
    name: "Անջատել լույսը",
    defaultValue: false,
    key: "s_ny_lights",
    onlyFor: SPECIAL_THEMES.newYear,
  },

  new_year_snowfall: {
    name: "Անջատել ձյունը",
    defaultValue: false,
    key: "s_ny_snowfall",
    onlyFor: SPECIAL_THEMES.newYear,
  },

  // notMergeLessonNumbers: { // for practice mode
  //   name: "Լսարանի թվերը անջատ ցույց տալ",
  //   defaultValue: true,
  //   key: "s_notMergeLessonNumbers",
  // },
};

const optionsKeys = Object.keys(optionsValues);

const SETTINGS = {
  optionsValues,
  optionsKeys,
};

export default SETTINGS;
