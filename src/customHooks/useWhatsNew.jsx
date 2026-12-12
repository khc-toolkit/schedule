// libs
import { useState } from "react";

// constants
import updates from "../constants/new";

const actualVersion = updates.version;
const STORAGE_KEY = "version";

export default function useWhatsNew() {
  const [isShowWhatsNew, setIsShowWhatsNew] = useState(() => {
    const userValue = localStorage.getItem(STORAGE_KEY) || actualVersion;

    if (userValue === actualVersion) {
      localStorage.setItem(STORAGE_KEY, actualVersion);
      return false;
    }

    document.body.style.overflow = "hidden";
    return true;
  });

  const updateWhatsNew = () => {
    localStorage.setItem(STORAGE_KEY, actualVersion);
    document.body.style.overflow = "initial";
    setIsShowWhatsNew(false);
  };

  return { isShowWhatsNew, updateWhatsNew };
}
