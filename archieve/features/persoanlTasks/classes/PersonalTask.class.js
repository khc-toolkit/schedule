export default class PersonalTask {
  constructor(id, title, link, shouldOnline = false) {
    this.id = id;
    this.title = title;
    this.link = link;
    this.shouldOnline = shouldOnline;
    this.isDone = false;
  }
}
