// libs
import { Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";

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
import TasksPage from "./pages/TasksPage";

// hooks
import useSpecialTheme from "./customHooks/useSpecialTheme";

// constants
import routes from "./constants/routes";
import { defaultRoute } from "./constants/routes";

// general styles
import "./app.css";

const InfoPage = lazy(() => import("./pages/InfoPage"));

function App() {
  const { isSpecialThemeActive, isNewYear, isHoliday } = useSpecialTheme();
  let specialThemeClassName = "";

  if (isSpecialThemeActive && isHoliday) {
    if (isNewYear) {
      specialThemeClassName = "newYear";
    }
  } else {
    specialThemeClassName = "default";
  }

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
          <Route
            path={routes.INFO}
            element={
              <Suspense
                fallback={
                  <div
                    className="border"
                    style={{
                      padding: "20px 0",
                      textAlign: "center",
                      background: "var(--bg-contrast)",
                      borderRadius: 10,
                    }}
                  >
                    Բեռնում․․
                  </div>
                }
              >
                <InfoPage />
              </Suspense>
            }
          />
          <Route path={routes.GENERAL_INFO} element={<GeneralInfoPage />} />
          <Route path={routes.LECTURES} element={<LecturersPage />} />
          <Route
            path={routes.WEEK_ITEMS_COUNT}
            element={<WeekItemsCountPage />}
          />
          <Route path={routes.TASKS} element={<TasksPage />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
