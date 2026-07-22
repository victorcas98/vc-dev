import Image from "next/image";
import imageWeb from "./assets/image-web.png";
import imageMobile from "./assets/image-mobile.png";
import FloatingButton from "@/components/home/FloatingButton";
import ImageWithLoader from "@/components/home/ImageWithLoader";

export default function Home() {
  return (
    <main className="flex flex-col">
      <div className="flex flex-1 items-end justify-end">
        <ImageWithLoader src={imageMobile} className="lg:hidden" alt="Victor-image" />
        <ImageWithLoader src={imageWeb} className="hidden lg:flex" alt="Victor-image" />
      </div>
      <FloatingButton />
    </main>
  );
}