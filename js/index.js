import { App } from "./App.js";

const radioElement = document.getElementById("js-radio");
const loadingElement = document.getElementById("loading");
const kimetuListContainerElement = document.getElementById("js-kimetu-list");

const app = new App({
  radioElement,
  loadingElement,
  kimetuListContainerElement,
});

window.addEventListener("load", () => {
  app.mount();
});

window.addEventListener("beforeunload", () => {
  app.unmount();
});
