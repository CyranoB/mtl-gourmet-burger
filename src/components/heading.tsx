interface types {
  title: string;
  desc: string;
  maxWidth?: number;
}

const Heading = ({ title, desc, maxWidth }: types) => {
  return (
    <div className="w-full flex flex-col items-center">
      <h2
        className={`text-2xl sm:text-3xl lg:text-[42px] leading-tight lg:leading-[50px] font-bold tracking-tight text-center mb-4 text-black1 dark:text-white`}
      >
        {title}
      </h2>
      <p
        className={`text-muted dark:text-muted-dark font-medium text-base text-center`}
        style={{ maxWidth: maxWidth ? `${maxWidth}px` : "none" }}
      >
        {desc}
      </p>
    </div>
  );
};

export default Heading;
