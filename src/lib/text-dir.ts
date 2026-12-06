/** New posts stay English on the Arabic blog: mark those as left to right. Arabic
 *  text gets nothing and inherits the page. dir="auto" is no help (many Arabic
 *  titles start with a Latin brand name), and dir="rtl" would switch the font
 *  (globals.css). */
export const textDir = (text: string) => (/[\u0600-\u06ff]/.test(text) ? undefined : "ltr");
