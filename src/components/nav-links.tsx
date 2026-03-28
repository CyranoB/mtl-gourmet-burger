"use client";

import { ScrollToSection } from "@/utils/scroll-to-section";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { type ReactNode } from "react";

interface NavLink {
  icon?: ReactNode;
  title: string;
  link: string;
}

interface PropsTypes {
  nav_links: NavLink[];
  isFooter?: boolean;
}

const NavLinks = ({ nav_links, isFooter = false }: PropsTypes) => {
  const router = useRouter();
  const pathname = usePathname();

  const handleNavigate = (item: NavLink) => {
    if (item.link.startsWith("#")) {
      const id = item.link.replace("#", "");
      if (pathname === "/") {
        ScrollToSection(id);
      } else {
        router.push("/" + item.link);
      }
    } else {
      router.push(item.link);
    }
  };

  return (
    <div
      className={`flex ${
        isFooter ? "flex-col" : "flex-col lg:flex-row lg:items-center"
      } gap-x-8 gap-y-6`}
    >
      {nav_links?.map((item: NavLink, index: number) =>
        item.link.startsWith("#") ? (
          <button
            key={index}
            className={`text-black1 dark:text-white cursor-pointer hover:text-primary dark:hover:text-primary transition-colors duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded ${
              !isFooter
                ? "text-center flex items-center font-semibold text-lg gap-2"
                : "font-medium text-left"
            }`}
            style={{
              lineHeight: "normal",
            }}
            onClick={() => handleNavigate(item)}
          >
            <span aria-hidden="true">{item?.icon}</span> {item?.title}
          </button>
        ) : (
          <Link
            key={index}
            href={item?.link}
            className={`text-black1 dark:text-white cursor-pointer hover:text-primary dark:hover:text-primary transition-colors duration-300 ease-in-out ${
              !isFooter
                ? "text-center flex items-center font-semibold text-lg gap-2"
                : "font-medium"
            }`}
            style={{
              lineHeight: "normal",
            }}
          >
            <span>{item?.icon}</span> {item?.title}
          </Link>
        )
      )}
    </div>
  );
};

export default NavLinks;
