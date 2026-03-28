"use client";

import React, { useState, useEffect } from "react";
import Heading from "@/components/heading";
import config from "@/config";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const StaticData = {
  title: "Frequently Asked Questions",
  below_title: "Have a question? Reach out via our support page",
  faqs: [
    {
      id: 1,
      question: "How do I book a professional?",
      answer:
        "Simply browse our directory, pick a professional that fits your needs, select an available time slot, and confirm your booking. You'll receive an instant confirmation email with all the details.",
    },
    {
      id: 2,
      question: "Are professionals vetted?",
      answer:
        "Yes. Every professional on our platform goes through a verification process that includes identity checks, credential validation, and reference reviews before they can accept bookings.",
    },
    {
      id: 3,
      question: "What if I need to cancel?",
      answer:
        "You can cancel or reschedule your appointment anytime from your dashboard. Cancellations made more than 24 hours in advance are fully refundable. Late cancellations may be subject to a fee depending on the professional's policy.",
    },
    {
      id: 4,
      question: "How do payments work?",
      answer:
        "All payments are processed securely through Stripe. You pay when you book, and the professional receives payment after the service is completed. We never store your card details directly.",
    },
    {
      id: 5,
      question: "Can I become a service provider?",
      answer:
        "Absolutely! Sign up as a professional, complete your profile with your credentials and services, and start accepting bookings. Our Pro plan gives you access to a full dashboard with analytics and scheduling tools.",
    },
    {
      id: 6,
      question: "Is my data secure?",
      answer:
        "Your privacy and security are our top priorities. We use industry-standard encryption, secure authentication, and never share your personal information with third parties without your consent.",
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
    return null;
  }

  return (
    <div className="flex justify-center items-center bg-warm-50 dark:bg-dark-bg my-16 w-full">
      <div className="max-w-[1440px] w-full px-4 sm:px-12">
        {isHomePage && (
          <div className="max-w-[624px] mx-auto mb-16">
            <Heading
              title="Frequently Asked Questions"
              desc={`Have a question? Email us at ${config.resend.supportEmail}`}
            />
          </div>
        )}
        <div>
          <Accordion defaultValue={["item-0"]} type="multiple">
            {faqData?.map((item: any, index: number) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="shadow-2xl dark:shadow-none border dark:border-dark-border py-2 px-6 rounded-[12px] bg-white dark:bg-gradient-to-r from-dark-card-from to-dark-card-to h-full transition-shadow duration-300 mb-4"
              >
                <AccordionTrigger className="text-start font-semibold text-xl hover:no-underline">
                  {item?.question}
                </AccordionTrigger>
                <AccordionContent className="mt-2">
                  <p className="text-muted dark:text-muted-dark font-medium text-base sm:mr-12 mb-4">
                    {item?.answer}
                  </p>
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
