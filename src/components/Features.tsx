import Heading from "@/components/heading";
import Auth from "@/icons/auth";
import Database from "@/icons/database";
import Email from "@/icons/email";
import Landing from "@/icons/landing";
import Licence from "@/icons/licence";
import Payment from "@/icons/payment";
import Seo from "@/icons/seo";
import Ui from "@/icons/ui";
import Image from "next/image";
import StopCodingBg from "@/assets/images/stop-coding-bg1.svg";
import StopCodingBgDark from "@/assets/images/stop-coding-bg2.svg";

import LandingImg from "@/assets/images/landing.svg";
import AuthImg from "@/assets/images/auth.svg";
import EmailImg from "@/assets/images/email.svg";
import PaymentImg from "@/assets/images/payment.svg";
import SeoImg from "@/assets/images/seo.svg";
import DatabaseImg from "@/assets/images/database.svg";
import UiImg from "@/assets/images/ui.svg";
import LicenceImg from "@/assets/images/licence.svg";

const LandingImgUrl = LandingImg.src;
const AuthImgUrl = AuthImg.src;
const EmailImgUrl = EmailImg.src;
const PaymentImgUrl = PaymentImg.src;
const SeoImgUrl = SeoImg.src;
const DatabaseImgUrl = DatabaseImg.src;
const UiImgUrl = UiImg.src;
const LicenceImgUrl = LicenceImg.src;

const data = [
  {
    icon: <Landing />,
    image: `${LandingImgUrl}`,
    title: "Browse Pros",
    desc: "Explore a curated directory of verified professionals in your area, filtered by service type, availability, and ratings",
    features: [
      "Search by category or location",
      "Filter by rating and availability",
      "View detailed pro profiles",
      "Compare services and pricing",
    ],
    time: "SAVE TIME",
  },
  {
    icon: <Seo />,
    image: `${SeoImgUrl}`,
    title: "Book Instantly",
    desc: "Pick a time that works for you and confirm your appointment in seconds — no more phone tag or waiting for callbacks",
    features: [
      "Real-time availability calendar",
      "Instant booking confirmation",
      "Reschedule or cancel anytime",
      "Automatic reminders",
    ],
    time: "ZERO HASSLE",
  },
  {
    icon: <Payment />,
    image: `${PaymentImgUrl}`,
    title: "Secure Payments",
    desc: "Pay safely through the platform with transparent pricing — no hidden fees, no cash needed",
    features: [
      "Secure online checkout",
      "Transparent pricing upfront",
      "Digital receipts & invoices",
      "Subscription plans available",
    ],
    time: "PEACE OF MIND",
  },
  {
    icon: <Database />,
    image: `${DatabaseImgUrl}`,
    title: "Reviews & Ratings",
    desc: "Make informed decisions with honest reviews from real customers who have used the service",
    features: [
      "Verified customer reviews",
      "Star ratings and scores",
      "Photo reviews",
      "Response from professionals",
    ],
    time: "TRUST & TRANSPARENCY",
  },
  {
    icon: <Auth />,
    image: `${AuthImgUrl}`,
    title: "Pro Profiles",
    desc: "Every professional has a detailed profile with credentials, experience, portfolio, and customer feedback",
    features: [
      "Verified credentials & badges",
      "Service portfolio & gallery",
      "Customer testimonials",
      "Response time & booking rate",
    ],
    time: "VERIFIED QUALITY",
  },
  {
    icon: <Email />,
    image: `${EmailImgUrl}`,
    title: "Notifications",
    desc: "Stay in the loop with timely email and in-app notifications for bookings, reminders, and updates",
    features: [
      "Booking confirmations",
      "Appointment reminders",
      "Status updates",
      "Promotional offers",
    ],
    time: "STAY INFORMED",
  },
  {
    icon: <Ui />,
    image: `${UiImgUrl}`,
    title: "Smart Scheduling",
    desc: "Intelligent scheduling that works around your availability and suggests the best times to book",
    features: [
      "AI-powered time suggestions",
      "Recurring appointment support",
      "Calendar sync",
      "Waitlist for popular pros",
    ],
    time: "EFFORTLESS PLANNING",
  },
  {
    icon: <Licence />,
    image: `${LicenceImgUrl}`,
    title: "Service Guarantee",
    desc: "Every booking is backed by our satisfaction guarantee — if something goes wrong, we make it right",
    features: [
      "Satisfaction guarantee",
      "Dispute resolution support",
    ],
    time: "RISK FREE",
    isAccent: true,
  },
];

const Features = () => {
  return (
    <div id="features" className="relative flex justify-center items-center w-full">
      <Image
        src={StopCodingBg}
        alt="background"
        fill
        style={{ objectFit: "cover" }}
        priority={true}
        className="z-0 block dark:hidden"
      />
      <Image
        src={StopCodingBgDark}
        alt="background"
        fill
        style={{ objectFit: "cover" }}
        priority={true}
        className="z-0 hidden dark:block"
      />
      <div className="relative z-10 max-w-[1440px] w-full px-4 sm:px-12 py-12">
        <div className="max-w-[528px] mx-auto mb-24">
          <Heading
            title="Everything You Need, All in One Place"
            desc="From finding the right professional to booking and paying — we handle it all so you can focus on what matters"
          />
        </div>
        {data?.map((item, index) => (
          <div
            key={index}
            className={`flex gap-8 lg:gap-4 justify-between mb-16 ${
              index % 2 === 0
                ? "flex-col-reverse lg:flex-row-reverse"
                : "flex-col-reverse lg:flex-row"
            }`}
          >
            <Image
              src={item.image}
              alt={item.title}
              width={590}
              height={315}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="rounded-[16px] lg:w-[50%]"
            />
            <div className="lg:w-[45%]">
              <div className="flex gap-2">
                <div className="text-accent dark:text-white mt-2">
                  {item.icon}
                </div>
                <div className="text-2xl lg:text-[32px] font-bold text-black1 dark:text-white">
                  {item.title}
                </div>
              </div>
              <p className="text-lg font-medium text-muted dark:text-muted-dark my-4">
                {item.desc}
              </p>
              <ul
                className={`list-disc ml-4 mb-6 ${
                  (item as any)?.isAccent
                    ? "marker:text-accent "
                    : "marker:text-success"
                }`}
              >
                {item.features.map((feature, index) => (
                  <li
                    key={index}
                    className="text-base font-medium text-black1 dark:text-white mb-2"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
              <div
                className={`text-white mb-4 text-sm font-semibold w-fit rounded-[6px] px-3 py-[6px] ${
                  (item as any)?.isAccent ? "bg-accent " : "bg-success"
                }`}
              >
                {item.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
