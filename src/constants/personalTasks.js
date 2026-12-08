// classes
import PersonalTask from "../classes/PersonalTask.class";

// contats
import ITEMS from "./items";

const PERSONAL_TASKS = [
  new PersonalTask(
    1,
    "Ընդհանուր",
    "https://drive.google.com/drive/folders/1ItGCxGyRWwyUzpd7dtOtl5dQnYfFWlf8",
  ),
  new PersonalTask(
    2,
    ITEMS.algoritms,
    "https://drive.google.com/drive/folders/1iXgdKkmVkFzLkQzRm1zW2OsG0aaUPSWu",
    true,
  ),
  new PersonalTask(
    3,
    ITEMS.armenianHistory,
    "https://drive.google.com/drive/folders/1CqtP0MKA9TESdIFG3ZyXy9J5-QQM7eAZ",
  ),
  new PersonalTask(
    4,
    ITEMS.armenianLanguage,
    "https://drive.google.com/drive/folders/1EJqQ--1NBw8mdgKecKq6C7hiGIGRMubn",
  ),
  new PersonalTask(
    5,
    ITEMS.cybersecurity,
    "https://drive.google.com/drive/folders/1XXSZvBeJYDFctlEf3g1o7CG_X97r8g_8",
    true,
  ),
  new PersonalTask(
    6,
    ITEMS.ecology,
    "https://drive.google.com/drive/folders/1DR32Sq4U8SGg2uMOgy-jKXWPSU2q6RDE",
  ),
  new PersonalTask(
    7,
    ITEMS.english,
    "https://drive.google.com/drive/folders/1X1xHz9WCa9kgfrPgD-CPwV4qGrw7_79K",
  ),
  new PersonalTask(
    8,
    ITEMS.lifeSafety,
    "https://drive.google.com/drive/folders/11Gsys5V89G_LGtz7t8Uo2pSerV-gTD3X",
  ),
  new PersonalTask(
    9,
    ITEMS.mathAnalysis,
    "https://drive.google.com/drive/folders/1EuQKWw5aRiIoODfxGTSUkN3Gz_Bb4eIu",
  ),
];

export default PERSONAL_TASKS;
