import { Poppins } from "next/font/google";
import ParentsGuideInteractive from "./ParentsGuideInteractive";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export default function ParentsGuideSection() {
  return <ParentsGuideInteractive fontClassName={poppins.className} />;
}
