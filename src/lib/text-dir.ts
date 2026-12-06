/** Direction of a post's own text. New posts stay English on the Arabic blog, and
 *  dir="auto" is no help: many Arabic titles start with a Latin brand name. */
export const textDir = (text: string) => (/[\u0600-\u06ff]/.test(text) ? "rtl" : "ltr");
