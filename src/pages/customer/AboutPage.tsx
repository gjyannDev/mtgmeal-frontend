import AboutImageOne from "@/assets/images/AboutImageOne.png";
import AboutImageTwo from "@/assets/images/AboutImageTwo.png";
import AboutImagesCard from "@/my-components/cards/AboutImagesCard";

export default function AboutPage() {
  return (
    <main className="">
      <section
        className="main-container bg-cover bg-center w-full h-[280px]"
        style={{ backgroundImage: `url(${AboutImageOne})` }}
      >
        <div className="pt-164 text-white">
          <h1 className="font-display text-lg font-bold md:text-2xl">
            Get to Know Us
          </h1>
          <p className="text-sm font-medium md:text-base md:max-w-sm">
            We're passionate about making healthy eating easy and fun for
            everyone. Here's a little bit about who we are and what drives us.
          </p>
        </div>
      </section>
      <section className="py-64">
        <div>
          <h1 className="font-display text-lg font-bold md:text-2xl">
            Who We Are
          </h1>
          <p className="font-body text-sm text-black-secondary font-semibold md:text-lg md:max-w-md">
            We’re a team passionate about making healthy eating easy, delicious,
            and stress-free.
          </p>
        </div>
        <div className="md:flex md:items-center md:gap-20 md:mt-16">
          <div className="flex justify-center md:justify-start">
            <img
              src={AboutImageTwo}
              alt="AboutImageTwo"
              className="w-full md:w-[356px]"
            />
          </div>
          <div>
            <h2 className="font-display text-base max-w-3xs font-bold md:text-lg md:max-w-xs">
              Fueling your journey with fresh, tasty meals made just for you.
            </h2>
            <p className="font-body text-sm text-black-secondary font-medium md:text-base md:max-w-sm mt-4">
              Our mission is to help you reach your health and fitness goals
              with fresh, personalized meals delivered right to your door. We
              believe eating well should be simple, enjoyable, and tailored to
              you.
            </p>
          </div>
        </div>
      </section>
      <section className="py-64 bg-hero-secondary">
        <div>
          <h1 className="font-display text-lg font-bold md:text-2xl">
            What We Do
          </h1>
          <p className="font-body text-sm text-black-secondary font-semibold md:text-lg md:max-w-sm">
            Fueling your journey with fresh, tasty meals made just for you.
          </p>
        </div>
        <div className="">
          <div className="relative w-full h-[1.25px] bg-line-primary mt-12 md:mt-16">
            <span className="absolute -right-[0.25px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-line-primary rotate-45"></span>
          </div>
          <div className="flex items-baseline gap-2 ml-48 md:justify-center md:gap-20 md:translate-y-12">
            <h1 className="font-body text-4xl font-semibold md:text-5xl">2</h1>
            <p className="font-body text-[10px] text-black-secondary font-medium md:text-base">
              types of meals tailored for your fitness goals
            </p>
          </div>
          <div className="relative w-full h-[1.50px] bg-line-primary md:mt-20">
            <span className="absolute -left-0.50 -top-0.75 w-1.5 h-1.5 bg-line-primary rounded-full"></span>
          </div>
          <div className="flex items-baseline gap-2 ml-48 md:ml-196 md:gap-20 md:translate-y-12">
            <h1 className="font-body text-4xl font-semibold md:text-5xl">4</h1>
            <p className="font-body text-[10px] text-black-secondary font-medium md:text-base">
              years of meal planning experience
            </p>
          </div>
          <div className="relative w-full h-[1.25px] bg-line-primary md:mt-20">
            <span className="absolute -right-[0.25px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-line-primary rotate-45"></span>
          </div>
          <div className="flex items-baseline gap-2 ml-48 md:ml-196 md:gap-20 md:translate-y-12">
            <h1 className="font-body text-4xl font-semibold md:text-5xl">8</h1>
            <p className="font-body text-[10px] text-black-secondary font-medium md:text-base">
              areas now served across the Philippines
            </p>
          </div>
          <div className="relative w-full h-[1.50px] bg-line-primary md:mt-20">
            <span className="absolute -left-0.50 -top-0.75 w-1.5 h-1.5 bg-line-primary rounded-full"></span>
          </div>
          <div className="flex items-baseline gap-2 md:ml-100 md:gap-20 md:translate-y-12">
            <h1 className="font-body text-4xl font-semibold md:text-5xl">2,5k+</h1>
            <p className="font-body text-[10px] text-black-secondary font-medium md:text-base">
              meals delivered monthly
            </p>
          </div>
          <div className="relative w-full h-[1.25px] bg-line-primary md:mt-20">
            <span className="absolute -right-[0.25px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-line-primary rotate-45"></span>
          </div>
          <div className="mt-12 md:mt-20">
            <h1 className="font-display text-base max-w-3xs font-bold md:text-lg">
              How We Help You Eat Better
            </h1>
            <p className="font-body text-sm text-black-secondary font-medium md:text-base">
              We create fresh, portioned meals tailored to your health goals and
              deliver them straight to your door. Eating better has never been
              easier or more convenient.
            </p>
          </div>
        </div>
      </section>
      <section className="py-64">
        <div>
          <h1 className="font-display text-lg font-bold md:text-2xl">
            Our Team Story
          </h1>
          <div className="py-20">
            <h2 className="font-display text-base max-w-3xs font-bold md:text-lg">
              Our Journey, Your Health
            </h2>
            <div className="py-8 flex flex-col grid-cols-3 gap-12 md:gap-16">
              <p className="font-body text-sm text-black-secondary font-medium md:text-base">
                MTG Meal started with a simple idea — eating healthy should be
                easy and enjoyable, not stressful. We know how tough it can be
                to balance work, workouts, and family while still trying to eat
                right. That’s why we set out to create meals that save time
                without sacrificing flavor or nutrition.
              </p>
              <p className="font-body text-sm text-black-secondary font-medium md:text-base">
                What began as cooking for friends and family quickly turned into
                something bigger. People loved the convenience, and even more,
                they loved how good the meals tasted. That’s when we knew we had
                the chance to help more people stay consistent with their health
                goals.
              </p>
              <p className="font-body text-sm text-black-secondary font-medium md:text-base">
                Today, our team is passionate about making every meal fresh,
                balanced, and delicious. We put care into every recipe so you
                can focus on living your life while we handle the meal prep.
                With MTG Meal, you don’t just eat better — you feel better, one
                meal at a time.
              </p>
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
