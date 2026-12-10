export default function formatVersion(version) {
  const v = version.split(".");
  if (v[2] === "0") {
    v.pop();
    return v.join(".");
  }

  return version;
}
