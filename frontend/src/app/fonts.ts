import localFont from "next/font/local";

export const lora = localFont({
  src: [
    {
      path: "../../public/fonts/Lora-VariableFont_wght.ttf",
      style: "normal",
    },
    {
      path: "../../public/fonts/Lora-Italic-VariableFont_wght.ttf",
      style: "italic",
    },
  ],
  variable: "--font-lora",
  display: "swap",
});
