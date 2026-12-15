// libs
import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";

// pages
import HomePage from "./pages/HomePage";
import SettingsPage from "./pages/SettingsPage";
import PracticePage from "./pages/PracticePage";
import SchedulePage from "./pages/SchedulePage";
import EventsPage from "./pages/EventsPage";
import ScheduleWeekPage from "./pages/ScheduleWeekPage";
import StoragePage from "./pages/StoragePage";
import GeneralInfoPage from "./pages/GeneralInfoPage";
import LecturersPage from "./pages/LecturersPage";
import WeekItemsCountPage from "./pages/WeekItemsCountPage";

// hooks
import useSpecialTheme from "./customHooks/useSpecialTheme";
import useTheme from "./customHooks/useTheme";

// constants
import routes from "./constants/routes";
import { defaultRoute } from "./constants/routes";

// general styles
import "./app.css";

function App() {
  const { isSpecialThemeActive, isNewYear } = useSpecialTheme();
  const { isLightTheme, isDarkTheme, isAutoTheme, setLight, setDark } =
    useTheme();

  let specialThemeClassName = "";

  if (isSpecialThemeActive) {
    if (isNewYear) {
      specialThemeClassName = "newYear";
    }
  } else {
    if (isLightTheme) {
      specialThemeClassName = "light";
    } else if (isDarkTheme) {
      specialThemeClassName = "dark";
    }
  }

  useEffect(() => {
    if (!isAutoTheme) return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = (event) => {
      event.matches ? setDark() : setLight();
    };

    handleChange(media);

    media.addEventListener("change", handleChange);

    return () => {
      media.removeEventListener("change", handleChange);
    };
  }, []);

  return (
    <div className={specialThemeClassName}>
      <Routes>
        <Route path={routes.HOME} element={<HomePage />}>
          <Route index element={<Navigate to={defaultRoute} />} />

          <Route path={routes.PRACTICE} element={<PracticePage />} />
          <Route path={routes.SCHEDULE} element={<SchedulePage />} />
          <Route path={routes.SCHEDULE_WEEK} element={<ScheduleWeekPage />} />
          <Route path={routes.EVENTS} element={<EventsPage />} />
          <Route path={routes.SETTINGS} element={<SettingsPage />} />
          <Route path={routes.STORAGE} element={<StoragePage />} />
          <Route path={routes.GENERAL_INFO} element={<GeneralInfoPage />} />
          <Route path={routes.LECTURES} element={<LecturersPage />} />
          <Route
            path={routes.WEEK_ITEMS_COUNT}
            element={<WeekItemsCountPage />}
          />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
