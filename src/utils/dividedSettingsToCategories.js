// constants
import { optionsValues } from "../constants/settings";

export default function dividedSettingsToCategories(optionsKeys) {
  const sections = new Map();

  for (let i = 0; i < optionsKeys.length; ++i) {
    const optionKey = optionsKeys[i];
    const optionData = optionsValues[optionKey];
    const { section: sectionTitle } = optionData;
    const section = sections.get(sectionTitle);

    if (section) {
      section.push(optionKey);
    } else {
      sections.set(sectionTitle, [optionKey]);
    }
  }

  return Array.from(sections);
}
