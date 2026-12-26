export const THEME_KEY = "rude-theme";

/** Выполняется до первой отрисовки, чтобы не было вспышки другой темы. */
export const themeScript = `(function(){var d=document.documentElement,t=null;try{t=localStorage.getItem("${THEME_KEY}")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";d.dataset.theme=t})()`;
