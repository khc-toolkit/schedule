// classes
import Event from "../classes/Event.class";

// constants
import ITEMS from "./items";

const allEvents = [
  new Event(
    "Ալգորիթմ․ և ծրագր․ հիմունքներ կոնսուլտացիա",
    null,
    "2027-01-15T11:30:00+04:00",
    "2027-01-15T12:30:00+04:00",
  ),

  new Event(
    "Կիբեռանվտանգության կոնսուլտացիա",
    null,
    "2026-12-25T10:30:00+04:00",
    "2026-12-25T12:00:00+04:00",
  ),

  new Event(
    "Մաթանալիզի կոնսուլտացիա",
    "1/404",
    "2026-12-18T12:40:00+04:00",
    "2026-12-18T13:30:00+04:00",
  ),

  new Event(
    "Անհատական առաջադրանք հանձնելու օրեր",
    "Դեկանատ",
    "2026-12-07T09:30:00+04:00",
    "2026-12-15T17:30:00+04:00",
  ),

  new Event(
    ITEMS.mathAnalysis,
    "2/100",
    "2026-12-23T14:00:00+04:00",
    "2026-12-23T17:00:00+04:00",
  ).setIsExam(),

  new Event(
    ITEMS.english,
    "1/408",
    "2026-12-28T10:00:00+04:00",
    "2026-12-28T13:00:00+04:00",
  ).setIsExam(),

  new Event(
    ITEMS.armenianHistory,
    "1/V1 հարկ",
    "2027-01-04T11:00:00+04:00",
    "2027-01-04T14:00:00+04:00",
  ).setIsExam(),

  new Event(
    ITEMS.lifeSafety,
    "1/404",
    "2027-01-07T11:00:00+04:00",
    "2027-01-07T14:00:00+04:00",
  ).setIsExam(),

  new Event(
    ITEMS.ecology,
    "1/408",
    "2027-01-07T10:00:00+04:00",
    "2027-01-07T13:00:00+04:00",
  ).setIsExam(),

  new Event(
    ITEMS.armenianLanguage,
    "1/404",
    "2027-01-11T11:00:00+04:00",
    "2027-01-11T14:00:00+04:00",
  ).setIsExam(),

  new Event(
    ITEMS.cybersecurity,
    "1/213",
    "2027-01-13T10:00:00+04:00",
    "2027-01-13T13:00:00+04:00",
  ).setIsExam(),

  new Event(
    ITEMS.algoritms,
    "1/213",
    "2027-01-18T12:30:00+04:00",
    "2027-01-18T15:30:00+04:00",
  ).setIsExam(),
];

allEvents.sort(
  (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
);

const prevEvents = [];
const featureEvents = [];

for (let i = 0; i < allEvents.length; ++i) {
  const event = allEvents[i];
  const { date } = event;

  if (!date) {
    featureEvents.push(event);
    continue;
  }

  const eDate = new Date(event.availableBefore || date).getTime();
  const nDate = Date.now();

  if (eDate - nDate < 0) {
    prevEvents.push(event.setIsPrev());
  } else {
    featureEvents.push(event);
  }
}

prevEvents.reverse();

const events = { featureEvents, prevEvents };

export default events;
