import Image from "next/image";
import AnimateOnScroll from "./AnimateOnScroll";

const StarIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="size-4 text-yellow-400"
    aria-hidden="true"
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z" />
  </svg>
);

const StarRating = ({ rating }: { rating: number }) => (
  <div
    role="img"
    aria-label={`Rating: ${rating} out of 5`}
    className="flex items-center gap-px"
  >
    {Array.from({ length: rating }).map((_, i) => (
      <StarIcon key={i} />
    ))}
  </div>
);

const testimonials = [
  {
    title: "Delivered on time, exceeded expectations",
    quote:
      "HNV Technolabs built our iOS app from scratch in just 10 weeks. The code quality was outstanding and the team communicated clearly at every step. We launched with zero critical bugs.",
    name: "James Carter",
    avatar: "/images/alex-morgon.webp",
    role: "CEO, RetailEdge",
    rating: 5,
  },
  {
    title: "Best Android development partner we've had",
    quote:
      "We've worked with three other agencies before HNV. None of them came close to the level of professionalism and technical depth this team brings. Our Android app now has a 4.8-star rating on the Play Store.",
    name: "Priya Sharma",
    avatar: "/images/sofia-ramirez.webp",
    role: "Product Manager, HealthTrack",
    rating: 5,
  },
  {
    title: "Flawless cross-platform app",
    quote:
      "We needed a single app for both Android and iOS without sacrificing quality. HNV Technolabs delivered a React Native app that feels completely native on both platforms. Highly recommended.",
    name: "Daniel Müller",
    avatar: "/images/daniel-kim.webp",
    role: "Founder, LogiMove",
    rating: 5,
  },
  {
    title: "Transparent process, great results",
    quote:
      "What I appreciated most was the transparency. Weekly demos, clear sprint goals, and honest communication when challenges came up. The final product was exactly what we envisioned.",
    name: "Sofia Ramirez",
    avatar: "/images/sofia-ramirez.webp",
    role: "CTO, FinPulse",
    rating: 5,
  },
  {
    title: "UI/UX design that wows users",
    quote:
      "The design team at HNV Technolabs completely transformed our app's look and feel. User retention went up by 40% after the redesign. The attention to detail is remarkable.",
    name: "Alex Morgan",
    avatar: "/images/alex-morgon.webp",
    role: "Head of Product, ShopNow",
    rating: 5,
  },
  {
    title: "Reliable long-term development partner",
    quote:
      "We've been working with HNV Technolabs for over two years across three different apps. They feel like an extension of our own team - reliable, skilled, and always focused on delivering value.",
    name: "Kevin Park",
    avatar: "/images/daniel-kim.webp",
    role: "VP Engineering, TravelMate",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="overflow-hidden bg-white py-10 md:py-14 lg:py-28 xl:overflow-visible"
    >
      <div className="mx-auto max-w-[76rem]">
        <AnimateOnScroll>
          <div className="space-y-4 px-4 text-center">
            <h2 className="mx-auto text-display-sm -tracking-[0.96px] text-text-primary lg:max-w-[38.75rem] lg:text-display-lg">
              What our clients say
            </h2>
            <h3 className="mx-auto text-md font-light text-text-secondary md:max-w-[29.375rem] lg:w-full lg:max-w-[38.75rem] lg:px-0">
              Hear directly from the founders, product managers, and CTOs who
              trusted HNV Technolabs to build their mobile products.
            </h3>
          </div>
        </AnimateOnScroll>

        <div className="relative mt-8 grid w-full grid-cols-1 gap-3 px-4 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <AnimateOnScroll
              key={`${testimonial.name}-${index}`}
              delay={index * 0.1}
              className="h-full"
            >
              <figure className="flex h-full flex-col gap-5 rounded-xl bg-background-secondary p-3 xl:rounded-2xl">
                <div className="flex grow flex-col gap-6 rounded-xl px-3 py-4">
                  <div className="size-6">
                    <Image
                      alt="quote"
                      loading="lazy"
                      width={24}
                      height={24}
                      src="/images/quote.svg"
                    />
                  </div>
                  <blockquote className="space-y-2">
                    <p className="text-lg text-text-primary">
                      {testimonial.title}.
                    </p>
                    <p className="text-md text-text-secondary">
                      {testimonial.quote}
                    </p>
                  </blockquote>
                </div>
                <figcaption className="flex items-center justify-between rounded-lg bg-white px-5 py-3">
                  <div className="flex items-center gap-x-3">
                    <Image
                      alt={testimonial.name}
                      loading="lazy"
                      width={44}
                      height={44}
                      className="size-11 rounded-full"
                      src={testimonial.avatar}
                    />
                    <div>
                      <p className="text-md font-medium text-text-primary">
                        {testimonial.name}
                      </p>
                      <p className="text-sm font-light text-text-secondary">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                  <StarRating rating={testimonial.rating} />
                </figcaption>
              </figure>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
