import Image from "next/image";
import Link from "next/link";

const showcases = [
  {
    title: "Agile Development Process",
    description:
      "We follow a transparent, sprint-based development cycle. You get regular demos, progress updates, and full visibility into every stage - from wireframes to the final app store submission.",
    image: "/images/app-login.png",
    reverse: false,
  },
  {
    title: "Quality Assurance & Testing",
    description:
      "Every app we ship goes through rigorous manual and automated testing across real devices. We ensure zero critical bugs, smooth performance, and a flawless experience before launch.",
    image: "/images/app-search.png",
    reverse: true,
  },
];

export default function AppShowcase() {
  return (
    <section id="portfolio" className="bg-white">
      <div className="mx-auto max-w-[76rem] py-14 md:py-14 lg:py-28">
        <div className="space-y-4 px-4 text-center">
          <h2 className="mx-auto text-display-sm -tracking-[0.96px] text-text-primary lg:max-w-[38.75rem] lg:text-display-lg">
            How we bring your app idea to life
          </h2>
          <h3 className="mx-auto text-md font-light text-text-secondary md:max-w-[29.375rem] lg:w-full lg:max-w-[38.75rem] lg:px-0">
            Our proven process ensures your product is built right - on time,
            within budget, and exactly the way you envisioned it.
          </h3>
        </div>
        <ul className="mt-14 flex flex-col gap-y-10 px-4 lg:mt-16 lg:gap-y-20 xl:px-0">
          {showcases.map((item, index) => (
            <li key={index}>
              <div
                className={`flex flex-col items-center justify-between gap-x-5 gap-y-6 md:px-10 lg:px-0 ${
                  item.reverse ? "md:flex-row-reverse" : "md:flex-row"
                }`}
              >
                <div className="flex w-full flex-col items-center text-center md:w-1/2 md:grow md:items-start md:text-left lg:max-w-[30.6875rem]">
                  <h3 className="text-display-xs text-text-primary lg:text-display-md">
                    {item.title}
                  </h3>
                  <p className="mt-5 text-md font-light text-text-secondary md:max-w-full lg:text-xl">
                    {item.description}
                  </p>
                  <Link
                    className="inline-flex items-center justify-center gap-1 rounded-[10px] border px-4 py-2.5 font-[family-name:var(--font-inter)] text-sm font-medium -tracking-[0.084px] transition-colors duration-300 focus-visible:outline-0 border-white/10 text-white [background:linear-gradient(180deg,rgba(255,255,255,0.16)0%,rgba(255,255,255,0)100%),#181B25] [box-shadow:0_1px_2px_0_rgba(21,14,27,0.24),_0_0_0_1px_#000] hover:bg-gray-700 focus-visible:[box-shadow:_0_1px_2px_0_rgba(16,_24,_40,_0.05),_0_0_0_4px_#F2F4F7] mt-6 w-full md:w-fit lg:mt-11"
                    href="/#contact"
                  >
                    Discuss Your Project
                  </Link>
                </div>
                <div className="w-full rounded-3xl border-t border-primary-base bg-[linear-gradient(180deg,rgba(198,189,250,0.50)_0%,#FFF_100%)] px-20 md:h-[18.75rem] md:max-w-[18.75rem] md:pt-10 lg:h-[31.25rem] lg:max-w-[31.25rem] lg:px-[9.125rem] lg:pt-[4.375rem] lg:pb-[1.5625rem]">
                  <Image
                    alt={`${item.title} showcase`}
                    loading="lazy"
                    width={600}
                    height={500}
                    className={`mt-10 h-auto w-full px-4 md:mt-0 md:px-0 xl:w-[37.5rem] ${
                      item.reverse ? "lg:mr-5 xl:mr-0" : ""
                    }`}
                    src={item.image}
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
