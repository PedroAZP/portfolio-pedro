import { SquareTerminal, TextAlignJustify } from "lucide-react";
import { Separator } from "./ui/separator";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export default function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    // Set initial values
    setIsScrolled(window.scrollY > 40);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={cn(
        "w-full fixed z-50 transition-transform duration-300 ease-in-out",
      )}
    >
      <div
        className={cn(
          "grid md:grid-cols-3 grid-cols-1 transition-all duration-300 shadow-sm backdrop-blur-md px-10 text-[#8083FF] py-4",
          isScrolled ? "backdrop-blur-xl bg-white/5" : "bg-[#0B1C30]",
        )}
      >
        <div className="md:flex gap-2 hidden">
          <SquareTerminal />
          <span>pedro_arthur</span>
        </div>
        <div className="flex justify-center items-center gap-7">
          <Link href="/">Início</Link>
          <Link href="#sobre">Sobre</Link>
          <Link href="#projetos">Projetos</Link>
          <Link href="#contato">Contato</Link>
        </div>
      </div>
      <Separator className="bg-[#38485D] w-full" />
    </div>
  );
}
