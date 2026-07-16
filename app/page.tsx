import Image from "next/image";
import imageWeb from "./assets/image-web.png";
import imageMobile from "./assets/image-mobile.png";
import FloatingButton from "@/components/home/FloatingButton";

export default function Home() {
  return (
    <main className="flex flex-col">
      <div className="flex flex-1 items-end justify-end">
        <Image className="lg:hidden" src={imageMobile} alt="Victor-image" />
        <Image className="hidden lg:flex" src={imageWeb} alt="Victor-image" />
      </div>
      <FloatingButton />
    </main>
  );
}