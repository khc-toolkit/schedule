export default function timerFormatWithTitle(inputSeconds) {
  if (inputSeconds < 60) {
    return `${inputSeconds} վայրկյան`;
  }

  let result = "";

  const days = Math.floor(inputSeconds / 86400);
  const hours = Math.floor((inputSeconds % 86400) / 3600);
  const minutes = Math.floor((inputSeconds % 3600) / 60);

  if (days > 0) result += `${days} օր`;
  if (hours > 0) result += ` ${hours} ժ․`;
  if (minutes > 0) result += ` ${minutes} ր․`;

  return result.trim();
}
