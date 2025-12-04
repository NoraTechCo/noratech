"use client";
import { useScroll } from "@/hooks/use-scroll";
import { useSelectedLayoutSegment } from "next/navigation";
import MaxWidthWrapper from "./MaxWidthWrapper";
import { Icons } from "./Icon";
import { cn } from "@/utils/cn";
import Link from "next/link";
import { Button } from "./Button";
import Image from "next/image";
  // import logoImage from '@/assets/images/logo.png'



interface NavBarProps {
  scroll?: boolean;
  large?: boolean;
}

const items = [
  { href: "#features", disabled: false, title: "ویژگی " },
  // { href: "#demo", disabled: false, title: "دمو" },
  { href: "#faq", disabled: false, title: "سوالات متداول" },
]

// Smooth scroll function
const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    const headerHeight = 80; // Adjust based on your header height
    const elementPosition = element.offsetTop - headerHeight;
    
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth'
    });
  }
};

export function Header({ scroll = false }: NavBarProps) {
  const scrolled = useScroll(50);
  const selectedLayout = useSelectedLayoutSegment();
  const documentation = selectedLayout === "docs";

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const sectionId = href.replace('#', '');
    scrollToSection(sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 flex w-full justify-center  backdrop-blur-xl transition-all ${
        scroll ? (scrolled ? "border-b" : "bg-transparent") : "border-b"
      }`}
    >
      <MaxWidthWrapper
        className="flex h-14 items-center justify-between py-4 "
        large={documentation}
      >
        <div className="flex gap-6 md:gap-10">
          <div className="flex items-center space-x-1.5 ">
            {/* <Icons.logo /> */}
            <Image
              src="/logo.png"
              alt={"logo"}
              width={60}
              height={60}
            />
            <span className="font-urban text-xl font-bold">
              {"Nora Tech"}
            </span>
          </div>
          <nav className="hidden gap-6 md:flex">
            {items.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={cn(
                  "flex items-center text-lg font-vazirmatn font-medium transition-colors hover:text-foreground/80 sm:text-sm cursor-pointer",
                  item.href.startsWith(`/${selectedLayout}`)
                    ? "text-foreground"
                    : "text-foreground/60",
                  item.disabled && "cursor-not-allowed opacity-80",
                )}
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            className="hidden gap-2 px-5 md:flex"
            variant="default"
            size="sm"
            rounded="full"
            onClick={(e)=>{
              const sectionId = 'contact'.replace('#', '');
              scrollToSection(sectionId);
            }}
          >
            <Icons.arrowRight className="size-4" />
            <span className="font-vazirmatn">تماس با ما</span>
          </Button>
        </div>
      </MaxWidthWrapper>
    </header>
  );
}