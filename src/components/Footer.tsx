import Image from "next/image";
import Logo from "@/components/logo";
import Link from "next/link";
import NavLinks from "@/components/nav-links";
import Telegram from "@/icons/telegram";
import Youtube from "@/icons/youtube";
import footerBg from "@/assets/images/footer-bg1.svg";
import footerBgDark from "@/assets/images/footer-bg2.svg";
import config from "@/config";

const nav_links1 = [
  {
    title: "Features",
    link: "#features",
  },
  {
    title: "Pricing",
    link: "#pricing",
  },
  {
    title: "Support",
    link: `mailto:${config.resend.supportEmail}`,
  },
];

const nav_links2 = [
  {
    title: "Terms of Service",
    link: "/tos",
  },
  {
    title: "Privacy Policy",
    link: "/privacy-policy",
  },
];

const data = [
  {
    link: "#",
    icon: <Youtube />,
  },
  {
    link: "#",
    icon: <Telegram />,
  },
];

const Footer = () => {
  return (
    <div className="relative flex justify-center items-center w-full">
      <Image
        src={footerBg}
        alt="background"
        fill
        style={{ objectFit: "cover" }}
        className="z-0 block dark:hidden"
      />
      <Image
        src={footerBgDark}
        alt="background"
        fill
        style={{ objectFit: "cover" }}
        className="z-0 hidden dark:block"
      />
      <div className="relative z-10 max-w-[1440px] w-full h-full px-4 sm:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 h-full gap-x-4 gap-y-12">
          <div className="flex flex-col !min-h-[inherit] justify-between gap-8">
            <Link href="/">
              <Logo />
            </Link>
            <div>
              <p className="text-xs text-muted dark:text-muted-dark font-medium">
                {config.appDescription}
              </p>
              <p className="text-xs text-muted dark:text-muted-dark font-medium">
                Copyright © {new Date().getFullYear()} - All rights reserved
              </p>
            </div>
          </div>
          <div className="sm:order-3 xl:order-2">
            <p className="uppercase text-muted-light dark:text-muted-dark font-semibold text-base mb-8">
              Links
            </p>
            <NavLinks nav_links={nav_links1} isFooter={true} />
          </div>
          <div className="sm:order-last xl:order-3">
            <p className="uppercase text-muted-light dark:text-muted-dark font-semibold text-base mb-8">
              Legal
            </p>
            <NavLinks nav_links={nav_links2} isFooter={true} />
          </div>
          <div className="sm:order-2 xl:order-last">
            <p className="uppercase text-muted-light dark:text-muted-dark font-semibold text-base mb-8">
              Connect
            </p>
            <div className="flex items-center gap-4">
              {data.map((item, index) => (
                <Link
                  key={index}
                  href={item?.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="shadow-lg bg-white dark:bg-dark-card-from dark:shadow-none dark:border dark:border-dark-border h-11 w-11 flex items-center justify-center rounded-[8px]">
                    {item?.icon}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
