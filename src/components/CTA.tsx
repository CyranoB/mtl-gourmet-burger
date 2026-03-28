import Link from "next/link";

const CTA = () => {
  return (
    <section className="flex justify-center items-center w-full bg-primary dark:bg-primary/90 py-20 md:py-28">
      <div className="max-w-[1440px] w-full px-4 sm:px-12">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <h2 className="font-bold text-2xl sm:text-3xl md:text-4xl tracking-tight mb-6 text-white">
            Find your first pro in under 2 minutes
          </h2>
          <p className="text-base md:text-lg text-white/80 mb-10 max-w-lg">
            Browse verified professionals, book an appointment, and pay
            securely — all without leaving the platform.
          </p>
          <Link
            href="/sign-up"
            className="text-primary dark:text-white font-semibold whitespace-nowrap text-sm px-8 md:px-12 py-4 rounded-lg bg-white dark:bg-white/10 dark:border dark:border-white/20 hover:scale-[1.05] transition-transform duration-300"
          >
            Create Free Account
          </Link>
          <p className="text-white/60 text-xs mt-4">
            No credit card required
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
