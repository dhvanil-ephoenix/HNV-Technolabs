import AnimateOnScroll from "./AnimateOnScroll";

export default function HeroStats() {
  return (
    <section className="bg-white py-10 md:py-14 lg:py-20">
      <AnimateOnScroll className="mx-auto flex max-w-[76rem] flex-col items-center justify-between gap-10 px-4 py-8 md:flex-row xl:px-0">
        <h2 className="max-w-[31.25rem] text-display-sm text-text-primary lg:text-display-md xl:max-w-[33.8125rem]">
          Trusted by startups and enterprises to deliver world-class mobile apps.
        </h2>
        <div className="flex w-full flex-wrap items-center gap-10 lg:w-fit lg:gap-16 xl:gap-20">
          <div className="space-y-1">
            <h2 className="text-display-md -tracking-[0.96px] lg:text-display-lg">
              150+
            </h2>
            <p className="text-sm text-text-secondary md:text-md">
              Apps Delivered
            </p>
          </div>
          <div className="space-y-1">
            <h2 className="text-display-md -tracking-[0.96px] lg:text-display-lg">
              50+
            </h2>
            <p className="text-sm text-text-secondary md:text-md">
              Happy Clients
            </p>
          </div>
          <div className="space-y-1">
            <h2 className="text-display-md -tracking-[0.96px] lg:text-display-lg">
              4.9
            </h2>
            <p className="text-sm text-text-secondary md:text-md">
              Average Client Rating
            </p>
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  );
}
