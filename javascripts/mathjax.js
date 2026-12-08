window.MathJax = {
  tex: {
    inlineMath: [["\\(", "\\)"]],
    displayMath: [["\\[", "\\]"]],
    processEscapes: true,
    processEnvironments: true,
    tags: "ams",               // Numera automáticamente las ecuaciones (1), (2), ...
    useLabelIds: true,          // Permite enlazar \eqref{...} en la página
    macros: {
      llbracket: ["\\left[\\!\\left[", 0],
      rrbracket: ["\\right]\\!\\right]", 0]
    }
  },
  options: {
    ignoreHtmlClass: ".*|",
    processHtmlClass: "arithmatex"
  }
};

document$.subscribe(() => {
  MathJax.startup.output.clearCache();
  MathJax.typesetClear();
  MathJax.texReset();
  MathJax.typesetPromise();
});
