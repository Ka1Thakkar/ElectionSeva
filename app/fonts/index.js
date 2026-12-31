import localFont from "next/font/local";

// Bundled so that builds do not depend on Google Fonts.
export const contentFont = localFont({ src: "./Roboto.woff2", weight: "100 900" });
export const headingFont = localFont({ src: "./RobotoCondensed.woff2", weight: "100 900" });
