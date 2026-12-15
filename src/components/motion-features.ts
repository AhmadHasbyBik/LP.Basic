// Fitur animasi Framer Motion dimuat terpisah (lazy) agar tidak membebani
// JavaScript awal halaman. Lihat MotionProvider di motion.tsx.
import { domAnimation } from "framer-motion";

export default domAnimation;
