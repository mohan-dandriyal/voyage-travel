import { A11y, Autoplay } from "swiper/modules";

// Both modules read the clock when Swiper constructs its instance.
export const browserSwiperModules =
  typeof window === "undefined" ? [] : [Autoplay, A11y];
