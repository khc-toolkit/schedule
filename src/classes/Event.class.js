export default class Event {
  constructor(title, place = null, date = null, availableBefore = null) {
    this.title = title;
    this.place = place;
    this.date = date;
    this.availableBefore = availableBefore;
    this.isPrev = false;
    this.isExam = false;
    this.isDiploma = false;
    this.isShowDuration = true;
  }

  setHideDuration() {
    this.isShowDuration = false;
    return this;
  }

  setIsPrev() {
    this.isPrev = true;
    return this;
  }

  setIsExam() {
    this.isExam = true;
    return this;
  }

  setIsDiploma() {
    this.isDiploma = true;
    return this;
  }
}
