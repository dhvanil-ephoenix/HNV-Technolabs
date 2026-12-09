import Image from "next/image";
import AnimateOnScroll from "./AnimateOnScroll";

const features = [
  {
    title: "Native Android Development",
    description:
      "We build high-performance native Android apps using Kotlin and Jetpack Compose - optimized for speed, battery life, and the full Android ecosystem.",
    image: "/images/android-service.png",
    imageWidth: 327,
    imageHeight: 225,
    colClass: "col-span-12 lg:col-span-5",
    imageContainerClass:
      "relative isolate flex h-[21.5rem] w-full items-center justify-center overflow-hidden rounded-lg bg-background-secondary md:rounded-[17px]",
  },
  {
    title: "Native iOS Development",
    description:
      "Our iOS engineers craft polished apps using Swift and SwiftUI - delivering smooth animations, intuitive gestures, and full Apple platform integration.",
    image: "/images/ios-service.png",
    imageWidth: 566,
    imageHeight: 264,
    colClass: "col-span-12 lg:col-span-7",
    imageContainerClass:
      "relative isolate flex w-full items-center justify-center overflow-hidden rounded-lg bg-background-secondary md:rounded-[17px] pb-0 h-[21.5rem] md:h-auto lg:h-[344px]",
  },
  {
    title: "Cross-Platform with React Native & Flutter",
    description:
      "Ship to both Android and iOS from a single codebase without compromising on quality. We use React Native and Flutter to cut time-to-market in half.",
    image: "/images/cross-platform-service.png",
    imageWidth: 505,
    imageHeight: 248,
    colClass: "col-span-12 lg:col-span-7",
    imageContainerClass:
      "relative isolate flex w-full items-center justify-center overflow-hidden rounded-lg bg-background-secondary md:rounded-[17px] h-[21.5rem] md:h-auto lg:h-[344px]",
  },
  {
    title: "UI/UX Design & Prototyping",
    description:
      "Every pixel matters. Our designers create intuitive, accessible, and visually stunning interfaces that keep users engaged and coming back.",
    image: "/images/ui-ux-design.png",
    imageWidth: 338,
    imageHeight: 248,
    colClass: "col-span-12 lg:col-span-5",
    imageContainerClass:
      "relative isolate flex h-[21.5rem] w-full items-center justify-center overflow-hidden rounded-lg bg-background-secondary md:rounded-[17px]",
  },
];

export default function Features() {
  return (
    <section
      id="services"
      className="mx-auto max-w-[76rem] py-[7.875rem] lg:py-[10.375rem] xl:py-[7.875rem]"
    >
      <AnimateOnScroll>
        <div className="space-y-4 px-4 text-center mx-auto max-w-[38.75rem]">
          <h2 className="mx-auto text-display-sm -tracking-[0.96px] text-text-primary lg:max-w-[38.75rem] lg:text-display-lg">
            End-to-end mobile app development services
          </h2>
          <h3 className="mx-auto text-md font-light text-text-secondary md:max-w-[29.375rem] lg:w-full lg:max-w-[38.75rem] lg:px-0">
            From ideation and design to development, testing, and deployment -
            we handle every stage of your mobile product journey.
          </h3>
        </div>
      </AnimateOnScroll>

      <ul className="relative mt-10 grid w-full grid-cols-12 gap-3 px-4 lg:mt-16 xl:gap-7 xl:px-0">
        {features.map((feature, index) => (
          <li key={feature.title} className={feature.colClass}>
            <AnimateOnScroll delay={index * 0.15} className="h-full">
              <div className="relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-xl bg-white p-5 md:rounded-3xl md:p-7 lg:rounded-2xl xl:rounded-3xl">
                <div className="space-y-3">
                  <h4 className="text-display-xs text-text-primary">
                    {feature.title}
                  </h4>
                  <p className="text-md font-light text-text-secondary">
                    {feature.description}
                  </p>
                </div>
                <div className={feature.imageContainerClass}>
                  <Image
                    alt={feature.title.toLowerCase()}
                    loading="lazy"
                    fill
                    className="object-cover"
                    src={feature.image}
                  />
                  <Image
                    role="presentation"
                    aria-hidden={true}
                    alt="background pattern"
                    loading="lazy"
                    fill
                    className="absolute inset-0 z-[-1] object-cover"
                    src="/images/feature-card-bg.svg"
                  />
                </div>
              </div>
            </AnimateOnScroll>
          </li>
        ))}
      </ul>
    </section>
  );
}
