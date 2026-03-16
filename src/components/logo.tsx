import Image from "next/image";
import logo from "@/assets/images/logo.svg";
import config from "@/config";

const Logo = ({ isLarge = false }) => {
  return (
    <div className="flex items-center gap-1">
      <Image
        src={logo}
        width={24}
        height={24}
        alt="logo"
        className={`${isLarge ? `hidden` : ""}`}
      />
      <div className="flex gap-1 items-center">
        <p
          className={`text-black1 dark:text-white ${
            isLarge
              ? "text-[20px] sm:text-[32px] leading-[20px] sm:leading-[32px] font-bold"
              : "text-[20px] leading-[20px] font-semibold"
          }`}
        >
          {config.appName}
        </p>
      </div>
    </div>
  );
};

export default Logo;
