"use client";

import React, { useState, useEffect } from "react";
import Heading from "@/components/heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const StaticData = {
  title: "A frequently asked questions",
  below_title: "Have another question? Contact me on X or by email",
  faqs: [
    {
      id: 1,
      question: "What do I get?",
      answer: `1. A NextJS starter with all the boilerplate code you need to launch your SaaS fast: Firebase Auth, Firestore database, Stripe payments, Resend emails, UI components, and more.<br />
      The repo includes:<br />
      - TypeScript<br />
      - Next.js App Router<br />
      - Firebase App Hosting deployment<br />
      - User Dashboard<br />
      2. Documentation to help you set up your app from scratch<br />
      3. Landing page with pricing, FAQ, and feature sections`,
    },
    {
      id: 2,
      question: "What tech stack inside?",
      answer:
        "Next.js, TypeScript, Firebase Auth, Firestore, Firebase App Hosting, shadcn UI, Resend, Stripe",
    },
    {
      id: 3,
      question: "Is it a website template? ",
      answer: `It's more than just a template. You can easily copy and paste website sections, including a pricing section, FAQ, and feature showcase. Additionally, you'll have access to UI components like buttons, modals, and animations. The starter also includes essential tools for running a SaaS business: payment processing, email integration, authentication, and SEO optimization.`,
    },
    {
      id: 4,
      question: "Why choose this boilerplate over others?",
      answer:
        "You are buying not components, you purchasing an experience to ship your micro SaaS fast and make fast money with it.",
    },
    {
      id: 5,
      question: "Are there any hidden costs?",
      answer: "Firebase has a generous free tier (Spark plan). Stripe fees apply to transactions. Resend has a free tier for email.",
    },
    {
      id: 6,
      question: "Can I get a refund?",
      answer:
        "After you purchase a product you will get an immediate access to all materials, so no. But rest assure that average time to launch micro SaaS startup is 7 days and start making money.",
    },
  ],
};

const Faq = ({ data, isHomePage }: any) => {
  const StaticFAQs = StaticData.faqs;
  const faqData = data?.length > 0 ? data : StaticFAQs;

  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return null; // Avoid rendering until after the initial mount
  }

  return (
    <div className="flex justify-center items-center bg-white dark:bg-[#010814] my-16 w-full">
      <div className="max-w-[1440px] w-full px-4 sm:px-12">
        {isHomePage && (
          <div className="max-w-[624px] mx-auto mb-16">
            <Heading
              title="A Frequently Asked Questions"
              desc="Have another question? Contact me on X or by email"
            />
          </div>
        )}
        <div>
          <Accordion defaultValue={["item-0"]} type="multiple">
            {faqData?.map((item: any, index: number) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="shadow-2xl dark:shadow-none border dark:border-[#373C53] py-2 px-6 rounded-[12px] bg-white dark:bg-gradient-to-r from-[#1E242D] to-[#0B111B] h-full transition-all duration-300 mb-4"
              >
                <AccordionTrigger className="text-start font-semibold text-xl hover:no-underline">
                  {item?.question}
                </AccordionTrigger>
                <AccordionContent className="mt-2">
                  <div className="text-[#010610A6] dark:text-[#808389] font-medium text-base sm:mr-12 mb-4">
                    <div dangerouslySetInnerHTML={{ __html: item?.answer }} />
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default Faq;
