import AboutImageOne from "@/assets/images/AboutImageOne.png";
import AboutImageTwo from "@/assets/images/AboutImageTwo.png";
import AboutImagesCard from "@/my-components/cards/AboutImagesCard";

export default function AboutPage() {
  return (
    <main className="">
      <section
        className="main-container bg-cover bg-center w-full h-[280px] lg:h-[380px]"
        style={{ backgroundImage: `url(${AboutImageOne})` }}
      >
        <div className="pt-164 text-white lg:pt-208 flex flex-col lg:gap-8">
          <h1 className="font-display text-lg font-bold md:text-2xl lg:text-4xl">
            Get to Know Us!
          </h1>
          <p className="text-sm font-medium md:text-base md:max-w-sm lg:text-2xl lg:max-w-lg">
            We're passionate about making healthy eating easy and fun for
            everyone. Here's a little bit about who we are and what drives us.
          </p>
        </div>
      </section>
      <section className="py-64">
        <div className="flex flex-col lg:gap-8">
          <h1 className="font-display text-lg font-bold md:text-2xl lg:text-4xl">
            Who We Are
          </h1>
          <p className="font-body text-sm text-black-secondary font-semibold md:text-lg md:max-w-md lg:text-2xl lg:max-w-xl">
            We’re a team passionate about making healthy eating easy, delicious,
            and stress-free.
          </p>
        </div>
        <div className="md:flex md:items-center md:gap-20 md:mt-16 lg:mt-24 lg:gap-32">
          <div className="flex justify-center md:justify-start">
            <img
              src={AboutImageTwo}
              alt="AboutImageTwo"
              className="w-full md:w-[340px] lg:w-[544px] object-cover"
            />
          </div>
          <div className="flex flex-col lg:gap-8">
            <h2 className="font-display text-base max-w-3xs font-bold md:text-lg md:max-w-xs lg:text-3xl lg:max-w-lg">
              Fueling your journey with fresh, tasty meals made just for you.
            </h2>
            <p className="font-body text-sm text-black-secondary font-medium md:text-base md:max-w-sm mt-4 lg:text-2xl lg:max-w-lg">
              Our mission is to help you reach your health and fitness goals
              with fresh, personalized meals delivered right to your door. We
              believe eating well should be simple, enjoyable, and tailored to
              you.
            </p>
          </div>
        </div>
      </section>
      <section className="py-64 bg-hero-secondary">
        <div className="flex flex-col lg:gap-8">
          <h1 className="font-display text-lg font-bold md:text-2xl lg:text-4xl">
            What We Do
          </h1>
          <p className="font-body text-sm text-black-secondary font-semibold md:text-lg md:max-w-sm lg:text-2xl lg:max-w-xl">
            Fueling your journey with fresh, tasty meals made just for you.
          </p>
        </div>
        <div className="lg:mt-48 lg:flex lg:flex-row lg:gap-64 lg:items-center">
          <div>
          <div className="relative w-full lg:w-[524px] lg:ml-0 h-[1.25px] bg-line-primary mt-12 md:mt-16 lg:h-[2.5px]">
            <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-line-primary rotate-45 lg:w-2 lg:h-2"></span>
          </div>
          <div className="flex items-baseline gap-2 ml-48 md:justify-center md:gap-20 md:translate-y-12 lg:ml-108 lg:justify-start">
            <h1 className="font-body text-4xl font-semibold md:text-5xl">2</h1>
            <p className="font-body text-[10px] text-black-secondary font-medium md:text-base lg:text-lg">
              types of meals tailored for your fitness goals
            </p>
          </div>
          <div className="relative w-full lg:w-[524px] lg:ml-0 h-[1.50px] bg-line-primary md:mt-20 lg:h-[2.5px]">
            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-line-primary rounded-full lg:w-2 lg:h-2"></span>
          </div>
          <div className="flex items-baseline gap-2 ml-48 md:ml-196 md:gap-20 md:translate-y-12 lg:ml-108 lg:justify-start">
            <h1 className="font-body text-4xl font-semibold md:text-5xl">4</h1>
            <p className="font-body text-[10px] text-black-secondary font-medium md:text-base lg:text-lg">
              years of meal planning experience
            </p>
          </div>
          <div className="relative w-full lg:w-[524px] lg:ml-0 h-[1.25px] bg-line-primary md:mt-20 lg:h-[2.5px]">
            <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-line-primary rotate-45 lg:w-2 lg:h-2"></span>
          </div>
          <div className="flex items-baseline gap-2 ml-48 md:ml-196 md:gap-20 md:translate-y-12 lg:ml-108 lg:justify-start">
            <h1 className="font-body text-4xl font-semibold md:text-5xl">8</h1>
            <p className="font-body text-[10px] text-black-secondary font-medium md:text-base lg:text-lg">
              areas now served across the Philippines
            </p>
          </div>
          <div className="relative w-full lg:w-[524px] lg:ml-0 h-[1.50px] bg-line-primary md:mt-20 lg:h-[3px]">
            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-line-primary rounded-full lg:w-2 lg:h-2"></span>
          </div>
          <div className="flex items-baseline gap-2 md:ml-100 md:gap-20 md:translate-y-12 lg:ml-12 lg:justify-start">
            <h1 className="font-body text-4xl font-semibold md:text-5xl">
              2,5k+
            </h1>
            <p className="font-body text-[10px] text-black-secondary font-medium md:text-base lg:text-lg">
              meals delivered monthly
            </p>
          </div>
          <div className="relative w-full lg:w-[524px] lg:ml-0 h-[1.25px] bg-line-primary md:mt-20 lg:h-[2.5px]">
            <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-line-primary rotate-45 lg:w-2 lg:h-2"></span>
          </div>
          </div>
          <div className="mt-12 md:mt-20 lg:text-right lg:flex lg:flex-col lg:items-end lg:gap-8">
            <h1 className="font-display text-base max-w-3xs font-bold md:text-lg lg:text-3xl lg:max-w-2xl">
              How We Help You Eat Better
            </h1>
            <p className="font-body text-sm text-black-secondary font-medium md:text-base lg:text-2xl">
              We create fresh, portioned meals tailored to your health goals and
              deliver them straight to your door. Eating better has never been
              easier or more convenient.
            </p>
          </div>
        </div>
      </section>
      <section className="py-88">
        <div>
          <h1 className="font-display text-lg font-bold md:text-2xl lg:text-4xl">
            Our Team Story
          </h1>
          <div className="py-20 lg:py-36">
            <div className="lg:flex lg:flex-col lg:gap-8">
            <h2 className="font-display text-base max-w-3xs font-bold md:text-lg lg:text-3xl lg:max-w-sm">
              Our Journey, Your Health
            </h2>
            <div className="py-8 flex flex-col grid-cols-3 gap-12 md:gap-16 lg:gap-24">
              <p className="font-body text-sm text-black-secondary font-medium md:text-base lg:text-2xl">
                MTG Meal started with a simple idea — eating healthy should be
                easy and enjoyable, not stressful. We know how tough it can be
                to balance work, workouts, and family while still trying to eat
                right. That’s why we set out to create meals that save time
                without sacrificing flavor or nutrition.
              </p>
              <p className="font-body text-sm text-black-secondary font-medium md:text-base lg:text-2xl">
                What began as cooking for friends and family quickly turned into
                something bigger. People loved the convenience, and even more,
                they loved how good the meals tasted. That’s when we knew we had
                the chance to help more people stay consistent with their health
                goals.
              </p>
              <p className="font-body text-sm text-black-secondary font-medium md:text-base lg:text-2xl">
                Today, our team is passionate about making every meal fresh,
                balanced, and delicious. We put care into every recipe so you
                can focus on living your life while we handle the meal prep.
                With MTG Meal, you don’t just eat better — you feel better, one
                meal at a time.
              </p>
            </div>
          </div>
          </div>
        </div>
        <div className="mt-20 mb-40 md:mt-32">
          <AboutImagesCard />
        </div>
      </section>
    </main>
  );
}
