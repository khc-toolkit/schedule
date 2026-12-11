export default class UpdateItem {
  static listTypes = {
    text: "text",
    img: "img",
    link: "link",
  };

  constructor(version) {
    this.version = version;
    this.list = [];
  }

  text(text) {
    this.list.push([UpdateItem.listTypes.text, text]);
    return this;
  }

  img(srcImg) {
    this.list.push([UpdateItem.listTypes.img, srcImg]);
    return this;
  }

  link(route, title) {
    this.list.push([UpdateItem.listTypes.link, [route, title]]);
    return this;
  }
}
