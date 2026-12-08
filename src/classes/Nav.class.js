export default class Nav {
  constructor(route, icon, iconActive, version = null) {
    this.route = route;
    this.icon = icon;
    this.iconActive = iconActive;
    this.version = version;
    this.disabled = false;
    this.fastNav = false;
  }

  disable() {
    this.disabled = true;
    return this;
  }

  main() {
    this.fastNav = true;
    return this;
  }
}
