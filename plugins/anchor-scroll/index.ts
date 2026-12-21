import path from "path";

import type { Plugin } from "@docusaurus/types";

import { READER_INPUT_FLAG } from "./module";

// Inline in <head> so that input made before the bundle arrives on a slow connection is seen.
const readerInputScript = `(function () {
  var mark = function () { window.${READER_INPUT_FLAG} = true; };
  ["wheel", "touchstart", "keydown", "mousedown"].forEach(function (type) {
    window.addEventListener(type, mark, { capture: true, passive: true, once: true });
  });
})();`;

export default function anchorScrollPlugin(): Plugin {
  return {
    name: "docusaurus-plugin-anchor-scroll",
    getClientModules() {
      return [path.resolve(__dirname, "./module")];
    },
    injectHtmlTags() {
      return { headTags: [{ tagName: "script", innerHTML: readerInputScript }] };
    },
  };
}
