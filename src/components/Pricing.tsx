import Heading from "@/components/heading";
import IconButton from "@/components/icon-button";
import Tick from "@/icons/tick";
import NotInclude from "@/icons/not-include";
import RightArrow from "@/icons/right-arrow";
import Image from "next/image";
import pricingBg from "@/assets/images/pricing-bg1.svg";
import pricingBgDark from "@/assets/images/pricing-bg2.svg";

const pricing_card = [
  {
    id: 1,
    title: "Basic",
    price_before: null,
    price_now: "Free",
    is_best_deal: false,
    btn_link: "#",
    features: [
      {
        id: 1,
        text: "Browse pro profiles",
      },
      {
        id: 2,
        text: "Read reviews & ratings",
      },
      {
        id: 3,
        text: "Book up to 3 appointments/month",
      },
      {
        id: 4,
        text: "Email confirmations",
      },
      {
        id: 5,
        text: "Basic search filters",
      },
      {
        id: 6,
        text: "Priority support",
        not_included: true,
      },
      {
        id: 7,
        text: "Pro dashboard",
        not_included: true,
      },
    ],
  },
  {
    id: 2,
    title: "Pro",
    price_before: null,
    price_now: "$19",
    is_best_deal: true,
    btn_link: "#",
    features: [
      {
        id: 1,
        text: "Everything in Basic",
      },
      {
        id: 2,
        text: "Unlimited bookings",
      },
      {
        id: 3,
        text: "Priority support",
      },
      {
        id: 4,
        text: "Pro dashboard & analytics",
      },
      {
        id: 5,
        text: "Calendar sync",
      },
      {
        id: 6,
        text: "Advanced search filters",
      },
      {
        id: 7,
        text: "Recurring appointments",
      },
    ],
  },
];

const PricingCard = ({ item }: any) => {
  return (
    <div
      className={`relative w-full max-w-[330px] mt-16 pb-5 pt-10 bg-white dark:bg-gradient-to-r from-dark-card-from to-dark-card-to h-full scale-1 hover:scale-[1.05] transition-transform duration-300 px-4 min-h-full border rounded-[16px] shadow-lg ${
        !item?.is_best_deal ? "border-muted-border" : "border-success"
      }`}
    >
      <div>
        <div>
          <p className="text-black1 dark:text-white font-medium text-lg">
            {item?.title}
          </p>
          <div className="flex items-center justify-start gap-2 my-3">
            {item?.price_before && (
              <p className="text-[#B7B8BB] dark:text-muted font-semibold pt-2 text-[26px] line-through">
                {item?.price_before}
              </p>
            )}
            <p
              className={`text-[42px] font-bold ${
                item?.is_best_deal
                  ? "text-success"
                  : "text-black1 dark:text-white"
              }`}
            >
              {item?.price_now}{" "}
              {item?.is_best_deal && (
                <span className="text-base font-semibold text-[#01061033] dark:text-[#808389]">
                  / month
                </span>
              )}
            </p>
          </div>
          {item?.features?.map((cardItem: any, index: number) => (
            <div key={index} className="flex items-center gap-2 mb-3">
              <div className="text-[#FD9292] dark:text-[#873135]">
                {cardItem?.not_included ? (
                  <NotInclude />
                ) : (
                  <Tick
                    width={item?.is_best_deal ? 19 : 16}
                    height={item?.is_best_deal ? 19 : 16}
                  />
                )}
              </div>
              <div className="flex justify-between items-center gap-3">
                <p
                  className={`font-medium ${
                    cardItem?.not_included
                      ? "text-muted dark:text-muted"
                      : "text-black1 dark:text-white"
                  } ${item?.is_best_deal ? "text-lg" : "text-base"}`}
                >
                  {cardItem?.text}
                </p>
              </div>
            </div>
          ))}
        </div>
        <a href={item?.btn_link} className="mt-5 mb-3 block">
          <IconButton text={item?.is_best_deal ? "Subscribe — $19/mo" : "Start Free"} icon={<RightArrow />} />
        </a>
        <p
          className={`text-center text-muted dark:text-muted ${
            item?.is_best_deal ? "text-lg" : "text-base"
          }`}
        >
          {item?.is_best_deal
            ? "Unlimited bookings & priority support"
            : "Perfect for getting started"}
        </p>
      </div>
      {item?.is_best_deal && (
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-success text-white text-lg font-bold rounded-[8px] px-6 py-3 uppercase">
          Best deal
        </div>
      )}
    </div>
  );
};

const Pricing = () => {
  return (
    <div className="relative flex justify-center items-center w-full">
      <Image
        src={pricingBg}
        alt="background"
        fill
        style={{ objectFit: "cover" }}
        className="z-0 block dark:hidden"
      />
      <Image
        src={pricingBgDark}
        alt="background"
        fill
        style={{ objectFit: "cover" }}
        className="z-0 hidden dark:block"
      />
      <div className="relative z-10 max-w-[1440px] w-full px-4 sm:px-12 py-12">
        <div id="pricing" className="max-w-[675px] mx-auto">
          <Heading
            title="Simple, Transparent Pricing"
            desc="Start for free. Upgrade when you need more."
            maxWidth={354}
          />
        </div>
        <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
          {pricing_card.map((card: any) => (
            <PricingCard key={card.id} item={card} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;
