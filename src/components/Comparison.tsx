import Heading from "@/components/heading";
import Logo from "@/components/logo";
import Tick from "@/icons/tick";
import Image from "next/image";
import VsImg from "@/assets/images/vs.svg";
import VsColImg from "@/assets/images/vs-col.svg";

const cards = [
  {
    isGreen: false,
    title: "The Old Way",
    items: [
      {
        time: "Tedious",
        text: "Calling around to find available pros",
      },
      {
        time: "Risky",
        text: "No reviews or verified credentials",
      },
      {
        time: "Hassle",
        text: "Cash only, no receipts",
      },
      {
        time: "Unreliable",
        text: "No-shows with no accountability",
      },
      {
        time: "Slow",
        text: "Days of phone tag to book",
      },
    ],
    totalTime: "= Frustration & Wasted Time",
  },
  {
    isGreen: true,
    title: <Logo />,
    items: [
      { text: "Browse detailed pro profiles" },
      { text: "Read verified reviews & ratings" },
      { text: "Book appointments online instantly" },
      { text: "Secure payments with receipts" },
      { text: "Automatic reminders & confirmations" },
      { text: "Service guarantee & support" },
    ],
    totalTime: "= Booked in Minutes",
  },
];

const ComparisonCard = ({ item }: any) => {
  return (
    <div
      className={`relative max-w-[350px] w-full pb-8 pt-6 px-4 min-h-[385px] border rounded-[16px] bg-white dark:bg-dark-card h-full scale-1 hover:scale-[1.05] transition-transform duration-300 ${
        !item?.isGreen ? "border-error dark:border-error/60" : "border-success dark:border-success/60"
      }`}
    >
      <div>
        <div className="text-black1 dark:text-white text-xl font-semibold mb-4">
          {item?.title}
        </div>
        {item?.items?.map((cardItem: any, index: number) => (
          <div
            key={index}
            className="flex gap-2 items-center justify-start mb-3"
          >
            {item?.isGreen ? (
              <div>
                <Tick width={20} height={20} />
              </div>
            ) : (
              <div className="text-error dark:text-white text-sm bg-error-bg whitespace-nowrap dark:bg-error px-[6px] py-1 rounded-[5px]">
                {cardItem?.time}
              </div>
            )}
            <p className={`text-black1 dark:text-white text-sm`}>
              {cardItem?.text}
            </p>
          </div>
        ))}
      </div>
      <div
        className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-[250px] text-center font-bold text-base py-2 px-3 rounded-lg ${
          item?.isGreen
            ? "bg-success text-white"
            : "bg-error-bg text-error dark:text-white dark:bg-error"
        }`}
      >
        {item?.totalTime}
      </div>
    </div>
  );
};

const Comparison = () => {
  return (
    <div className="flex justify-center items-center w-full bg-warm-50 dark:bg-dark-bg pt-12 pb-24">
      <div className="max-w-[1440px] w-full px-4 sm:px-12">
        <div className="max-w-[440px] mx-auto mb-12">
          <Heading
            title="A Better Way to Book Services"
            desc="Stop wasting time searching for reliable professionals — find, book, and pay in one seamless experience"
          />
        </div>
        <div className="flex gap-8 items-center justify-center flex-col lg:flex-row">
          <ComparisonCard item={cards[0]} />
          <Image
            src={VsImg}
            alt="vs"
            width={134}
            height={350}
            className="h-[350px] hidden lg:block dark:invert dark:opacity-60"
          />
          <Image
            src={VsColImg}
            alt="vs"
            width={134}
            height={350}
            className="h-[170px] block lg:hidden mt-4 dark:invert dark:opacity-60"
          />
          <ComparisonCard item={cards[1]} />
        </div>
      </div>
    </div>
  );
};

export default Comparison;
