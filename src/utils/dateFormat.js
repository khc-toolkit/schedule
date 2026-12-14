// utils

const months = [
  "Հնվ",
  "Փտր",
  "Մրտ",
  "Ապր",
  "Մյս",
  "Հնս",
  "Հլս",
  "Օգս",
  "Սեպ",
  "Հոկ",
  "Նոյ",
  "Դեկ",
];

export default function dateFormat(
  inputDate,
  isShowTime = false,
  isShowYear = true,
) {
  const date = new Date(inputDate);

  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();

  const hours = date.getHours();
  const minutes = date.getMinutes();

  let result = `${day} ${months[month]}`;

  if (year !== new Date().getFullYear() && isShowYear) {
    result += ` ${year}`;
  }

  if (!inputDate?.includes("00:00:00") || isShowTime) {
    result += ` ${format(hours)}:${format(minutes)}`;
  }

  return result;
}

function format(value) {
  return value < 10 ? `0${value}` : value;
}
