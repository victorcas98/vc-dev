
import Image from "next/image";
import logo from "@/app/assets/vcd-logo.png";
import MenuBar from "./MenuBar";
const text = "Frontend Software Engineer | React Specialist | SEO | Web Development | UI/UX Design | Performance Optimization | Accessibility Advocate | Continuous Learning | Problem Solver | \u00a0\u00a0\u00a0\u00a0";

export default function Header() {
  return (
    <div className="overflow-hidden w-full whitespace-nowrap">
      <div className="inline-flex animate-marquee">
        <span>{text}</span>
        <span>{text}</span>
      </div>
      <div className="flex lg:flex-col items-center justify-evenly py-8">
        <Image className="w-[40%] lg:w-[10%] lg:block lg:mx-auto lg:my-4" src={logo} alt="logo" />
        <MenuBar />
      </div>
    </div>
  );
}