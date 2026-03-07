import { Helmet } from "react-helmet-async";
import AboutImageOne from "@/assets/images/AboutImageOne.png";
import AboutImageTwo from "@/assets/images/AboutImageTwo.png";
import AboutImagesCard from "@/my-components/cards/AboutImagesCard";

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us | MTG Meal</title>
      </Helmet>
      <main className="">
        <section
          className="full-bleed bg-cover bg-center h-[280px] md:h-[300px] lg:h-[380px] xl:h-[480px]"
          style={{ backgroundImage: `url(${AboutImageOne})` }}
        >
          <div className="main-container pt-164 text-white lg:pt-208 flex flex-col lg:gap-8 xl:gap-12 xl:pt-256">
            <h1 className="font-display text-lg font-bold md:text-2xl lg:text-4xl xl:text-5xl">
              Get to Know Us!
            </h1>
            <p className="text-sm font-medium md:text-base md:max-w-sm lg:text-2xl lg:max-w-lg xl:text-3xl xl:max-w-2xl">
              We're passionate about making healthy eating easy and fun for
              everyone. Here's a little bit about who we are and what drives us.
            </p>
          </div>
        </section>
        <section className="py-56 md:py-68 lg:py-80 xl:py-112">
          <div className="flex flex-col gap-4 lg:gap-8">
            <h1 className="font-display text-lg font-bold md:text-2xl lg:text-4xl xl:text-5xl">
              Who We Are
            </h1>
            <p className="font-body text-sm text-black-secondary font-semibold md:text-lg md:max-w-md lg:text-2xl lg:max-w-xl xl:text-3xl xl:max-w-2xl">
              We’re a team passionate about making healthy eating easy,
              delicious, and stress-free.
            </p>
          </div>
          <div className="md:flex md:items-center md:gap-20 md:mt-16 lg:mt-24 lg:gap-32 xl:mt-32 xl:gap-40">
            <div className="-mx-16 sm:-mx-24 md:mx-0 md:flex-1 my-12">
              <img
                src={AboutImageTwo}
                alt="AboutImageTwo"
                className="w-full object-cover rounded-xl"
              />
            </div>
            <div className="flex flex-col gap-4 md:flex-1 lg:gap-8">
              <h2 className="font-display text-base max-w-3xs font-bold md:text-lg md:max-w-xs lg:text-3xl lg:max-w-lg xl:text-4xl xl:max-w-xl">
                Fueling your journey with fresh, tasty meals made just for you.
              </h2>
              <p className="font-body text-sm text-black-secondary font-medium md:text-base md:max-w-sm mt-4 lg:text-2xl lg:max-w-lg xl:text-3xl xl:max-w-xl">
                Our mission is to help you reach your health and fitness goals
                with fresh, personalized meals delivered right to your door. We
                believe eating well should be simple, enjoyable, and tailored to
                you.
              </p>
            </div>
          </div>
        </section>
        <section className="full-bleed py-56 bg-hero-secondary md:py-68 lg:py-88 xl:py-112">
          <div className="main-container flex flex-col gap-4 lg:gap-8">
            <h1 className="font-display text-lg font-bold md:text-2xl lg:text-4xl xl:text-5xl">
              What We Do
            </h1>
            <p className="font-body text-sm text-black-secondary font-semibold md:text-lg md:max-w-sm lg:text-2xl lg:max-w-xl xl:text-3xl xl:max-w-2xl">
              Fueling your journey with fresh, tasty meals made just for you.
            </p>
          </div>
          <div className="lg:mt-48 lg:flex lg:flex-row lg:gap-64 lg:items-center xl:gap-96">
            <div>
              <div className="relative w-full lg:w-[524px] lg:ml-0 h-[1.25px] bg-line-primary mt-20 md:mt-16 lg:h-[2.5px] xl:mt-20 xl:w-[712px] xl:h-[3px]">
                <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-line-primary rotate-45 lg:w-2 lg:h-2 xl:w-3.5 xl:h-3.5"></span>
              </div>
              <div className="flex items-baseline gap-2 ml-48 md:justify-center md:gap-20 md:translate-y-12 lg:ml-108 lg:justify-start xl:ml-172">
                <h1 className="font-body text-4xl font-semibold md:text-5xl xl:text-7xl">
                  2
                </h1>
                <p className="font-body text-[10px] text-black-secondary font-medium md:text-base lg:text-lg xl:text-2xl">
                  types of meals tailored for your fitness goals
                </p>
              </div>
              <div className="relative w-full lg:w-[524px] lg:ml-0 h-[1.50px] bg-line-primary md:mt-20 lg:h-[2.5px] xl:w-[712px] xl:h-[3.5px]">
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-line-primary rounded-full lg:w-2 lg:h-2 xl:w-3.5 xl:h-3.5"></span>
              </div>
              <div className="flex items-baseline gap-2 ml-48 md:ml-196 md:gap-20 md:translate-y-12 lg:ml-108 lg:justify-start xl:ml-172">
                <h1 className="font-body text-4xl font-semibold md:text-5xl xl:text-7xl">
                  4
                </h1>
                <p className="font-body text-[10px] text-black-secondary font-medium md:text-base lg:text-lg xl:text-2xl">
                  years of meal planning experience
                </p>
              </div>
              <div className="relative w-full lg:w-[524px] lg:ml-0 h-[1.25px] bg-line-primary md:mt-20 lg:h-[2.5px] xl:w-[712px] xl:h-[3px]">
                <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-line-primary rotate-45 lg:w-2 lg:h-2 xl:w-3.5 xl:h-3.5"></span>
              </div>
              <div className="flex items-baseline gap-2 ml-48 md:ml-196 md:gap-20 md:translate-y-12 lg:ml-108 lg:justify-start xl:ml-172">
                <h1 className="font-body text-4xl font-semibold md:text-5xl xl:text-7xl">
                  8
                </h1>
                <p className="font-body text-[10px] text-black-secondary font-medium md:text-base lg:text-lg xl:text-2xl">
                  areas now served across the Philippines
                </p>
              </div>
              <div className="relative w-full lg:w-[524px] lg:ml-0 h-[1.50px] bg-line-primary md:mt-20 lg:h-[3px] xl:w-[712px] xl:h-[3.5px]">
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-line-primary rounded-full lg:w-2 lg:h-2 xl:w-3.5 xl:h-3.5"></span>
              </div>
              <div className="flex items-baseline gap-2 md:ml-100 md:gap-20 md:translate-y-12 lg:ml-12 lg:justify-start xl:ml-32">
                <h1 className="font-body text-4xl font-semibold md:text-5xl xl:text-7xl">
                  2,5k+
                </h1>
                <p className="font-body text-[10px] text-black-secondary font-medium md:text-base lg:text-lg xl:text-2xl">
                  meals delivered monthly
                </p>
              </div>
              <div className="relative w-full lg:w-[524px] lg:ml-0 h-[1.25px] bg-line-primary md:mt-20 lg:h-[2.5px] xl:w-[712px] xl:h-[3.5px]">
                <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-line-primary rotate-45 lg:w-2 lg:h-2 xl:w-3.5 xl:h-3.5"></span>
              </div>
            </div>
            <div className="mt-16 md:mt-20 lg:text-right lg:flex lg:flex-col lg:items-end lg:gap-8">
              <h1 className="font-display text-base max-w-3xs font-bold md:text-lg lg:text-3xl lg:max-w-2xl xl:text-4xl xl:max-w-md">
                How We Help You Eat Better
              </h1>
              <p className="font-body text-sm text-black-secondary font-medium mt-4 md:text-base lg:text-2xl xl:text-3xl xl:max-w-lg">
                We create fresh, portioned meals tailored to your health goals
                and deliver them straight to your door. Eating better has never
                been easier or more convenient.
              </p>
            </div>
          </div>
        </section>
        <section className="py-56 md:py-68 lg:py-88 xl:py-136">
          <div>
            <h1 className="font-display text-lg font-bold md:text-2xl lg:text-4xl xl:text-5xl xl:mb-20">
              Our Team Story
            </h1>
            <div className="py-20 lg:py-36">
              <div className="lg:flex lg:flex-col lg:gap-8 xl:gap-32">
                <h2 className="font-display text-base max-w-3xs font-bold md:text-lg lg:text-3xl lg:max-w-sm xl:text-4xl xl:max-w-md">
                  Our Journey, Your Health
                </h2>
                <div className="py-8 flex flex-col grid-cols-3 gap-12 md:gap-16 lg:gap-24">
                  <p className="font-body text-sm text-black-secondary font-medium md:text-base lg:text-2xl xl:text-3xl">
                    MTG Meal started with a simple idea — eating healthy should
                    be easy and enjoyable, not stressful. We know how tough it
                    can be to balance work, workouts, and family while still
                    trying to eat right. That’s why we set out to create meals
                    that save time without sacrificing flavor or nutrition.
                  </p>
                  <p className="font-body text-sm text-black-secondary font-medium md:text-base lg:text-2xl xl:text-3xl">
                    What began as cooking for friends and family quickly turned
                    into something bigger. People loved the convenience, and
                    even more, they loved how good the meals tasted. That’s when
                    we knew we had the chance to help more people stay
                    consistent with their health goals.
                  </p>
                  <p className="font-body text-sm text-black-secondary font-medium md:text-base lg:text-2xl xl:text-3xl">
                    Today, our team is passionate about making every meal fresh,
                    balanced, and delicious. We put care into every recipe so
                    you can focus on living your life while we handle the meal
                    prep. With MTG Meal, you don’t just eat better — you feel
                    better, one meal at a time.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-20 mb-40 md:mt-32 md:mb-60 lg:mb-80 xl:mt-48 xl:mb-104">
            <AboutImagesCard />
          </div>
        </section>
      </main>
    </>
  );
}
