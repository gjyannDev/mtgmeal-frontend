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
          <h1 className="font-display text-lg font-bold">Get to Know Us</h1>
          <p className="text-sm font-medium">
            We're passionate about making healthy eating easy and fun for
            everyone. Here's a little bit about who we are and what drives us.
          </p>
        </div>
      </section>
      <section className="py-56">
        <div>
          <h1 className="font-display text-lg font-bold">Who We Are</h1>
          <p className="font-body text-sm text-black-secondary font-semibold">
            We’re a team passionate about making healthy eating easy, delicious,
            and stress-free.
          </p>
        </div>
        <div>
          <img
            src={AboutImageTwo}
            alt="AboutImageTwo"
            className="w-full pt-8"
          />
        </div>
        <div className="pt-12">
          <div>
            <h2 className="font-display text-base max-w-3xs font-bold">
              Fueling your journey with fresh, tasty meals made just for you.
            </h2>
            <p className="font-body text-sm text-black-secondary font-medium">
              Our mission is to help you reach your health and fitness goals
              with fresh, personalized meals delivered right to your door. We
              believe eating well should be simple, enjoyable, and tailored to
              you.
            </p>
          </div>
        </div>
      </section>
      <section className="py-40 bg-hero-secondary">
        <div>
          <h1 className="font-display text-lg font-bold">What We Do</h1>
          <p className="font-body text-sm text-black-secondary font-semibold">
            Fueling your journey with fresh, tasty meals made just for you.
          </p>
        </div>
        <div>
          <div className="relative w-full h-[1.25px] bg-line-primary  mt-12">
            <span className="absolute -right-[0.25px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-line-primary rotate-45"></span>
          </div>
          <div className="flex items-baseline gap-2 ml-48">
            <h1 className="font-body text-4xl font-semibold">2</h1>
            <p className="font-body text-[10px] text-black-secondary font-medium">
              types of meals tailored for your fitness goals
            </p>
          </div>
          <div className="relative w-full h-[1.50px] bg-line-primary">
            <span className="absolute -left-0.50 -top-0.75 w-1.5 h-1.5 bg-line-primary rounded-full"></span>
          </div>

          <div className="flex items-baseline gap-2 ml-48">
            <h1 className="font-body text-4xl font-semibold">4</h1>
            <p className="font-body text-[10px] text-black-secondary font-medium">
              years of meal planning experience
            </p>
          </div>
          <div className="relative w-full h-[1.25px] bg-line-primary">
            <span className="absolute -right-[0.25px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-line-primary rotate-45"></span>
          </div>
          <div className="flex items-baseline gap-2 ml-48">
            <h1 className="font-body text-4xl font-semibold">8</h1>
            <p className="font-body text-[10px] text-black-secondary font-medium">
              areas now served across the Philippines
            </p>
          </div>
          <div className="relative w-full h-[1.50px] bg-line-primary">
            <span className="absolute -left-0.50 -top-0.75 w-1.5 h-1.5 bg-line-primary rounded-full"></span>
          </div>
          <div className="flex items-baseline gap-2">
            <h1 className="font-body text-4xl font-semibold">2,5k+</h1>
            <p className="font-body text-[10px] text-black-secondary font-medium">
              meals delivered monthly
            </p>
          </div>
          <div className="relative w-full h-[1.25px] bg-line-primary">
            <span className="absolute -right-[0.25px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-line-primary rotate-45"></span>
          </div>
          <div className="mt-12">
            <h1 className="font-display text-base max-w-3xs font-bold">
              How We Help You Eat Better
            </h1>
            <p className="font-body text-sm text-black-secondary font-medium">
              We create fresh, portioned meals tailored to your health goals and
              deliver them straight to your door. Eating better has never been
              easier or more convenient.
            </p>
          </div>
        </div>
      </section>
      <section className="py-40">
        <div>
          <h1 className="font-display text-lg font-bold">Our Team Story</h1>
          <div className="py-12">
            <h2 className="font-display text-base max-w-3xs font-bold">
              Our Journey, Your Health
            </h2>
            <div className="py-4 flex flex-col grid-cols-3 gap-12">
              <p className="font-body text-sm text-black-secondary font-medium">
                MTG Meal started with a simple idea — eating healthy should be
                easy and enjoyable, not stressful. We know how tough it can be
                to balance work, workouts, and family while still trying to eat
                right. That’s why we set out to create meals that save time
                without sacrificing flavor or nutrition.
              </p>
              <p className="font-body text-sm text-black-secondary font-medium">
                What began as cooking for friends and family quickly turned into
                something bigger. People loved the convenience, and even more,
                they loved how good the meals tasted. That’s when we knew we had
                the chance to help more people stay consistent with their health
                goals.
              </p>
              <p className="font-body text-sm text-black-secondary font-medium">
                Today, our team is passionate about making every meal fresh,
                balanced, and delicious. We put care into every recipe so you
                can focus on living your life while we handle the meal prep.
                With MTG Meal, you don’t just eat better — you feel better, one
                meal at a time.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-20 mb-40">
          <AboutImagesCard />
        </div>
      </section>
    </main>
  );
}
