import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import HeroSectionImage from "@/assets/images/home-hero.png";
import { ArrowRight } from "lucide-react";
import ChooseUsCards from "@/my-components/cards/ChooseUsCards";
import ChooseUsCardsTwo from "@/my-components/cards/ChooseUsCardsTwo";
import ChooseUsCardsThree from "@/my-components/cards/ChooseUsCardsThree";
import ChooseUsCardsFour from "@/my-components/cards/ChooseUsCardsFour";
import ChooseUsCardsFive from "@/my-components/cards/ChooseUsCardsFive";
import MealPlanHighlightsImage from "@/assets/images/meal-plan-highlights.jpg";
import { Link } from "react-router-dom";
import HowItWorksCard from "@/my-components/cards/HowItWorksCard";
import HowItWorksCardTwo from "@/my-components/cards/HowItWorksCardTwo";
import HowItWorksCardThree from "@/my-components/cards/HowItWorksCardThree";
import HowItWorksCardFour from "@/my-components/cards/HowItWorksCardFour";
import ArrowOneImage from "@/assets/images/arrow-one.png";
import ArrowTwoImage from "@/assets/images/arrow-two.png";
import ArrowThreeImage from "@/assets/images/arrow-three.png";
import CustomerReviewCard from "@/my-components/cards/CustomerReviewCard";
import PhotoOneImg from "@/assets/images/img-one.jpg";
import PhotoTwoImg from "@/assets/images/img-two.jpg";

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Home | MTG Meal</title>
      </Helmet>
      <main className="py-40">
        <section className="main-container justify-center pb-56 md:py-48 lg:py-52">
          <div className="flex flex-col lg:justify-around">
            <div className="flex flex-col items-center gap-32">
              <div className="flex flex-col gap-12 items-center lg:gap-20">
                <h1 className="font-bold font-display text-2xl text-center md:text-3xl md:max-w-lg lg:text-5xl">
                  The Meal Plan that Plans for You.
                </h1>
                <p className="font-body text-base text-center text-black-secondary font-semibold md:text-lg md:max-w-lg lg:text-2xl lg:max-w-2xl">
                  Stay on track with personalized meal plans crafted for your
                  lifestyle and goals.
                </p>
              </div>
              <div className="">
                <Link to="/meal-plans">
                  <Button
                    data-testid="browse-meal-btn"
                    size="xs"
                    className="lg:text-base"
                  >
                    Get Started
                    <ArrowRight />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="mt-36 md:mt-28 lg:mt-20">
              <img
                src={HeroSectionImage}
                alt="Home Hero"
                loading="eager"
                className="w-full h-156 object-cover md:h-[388px] lg:h-[532px] lg:object-contain"
              />
            </div>
          </div>
        </section>
        <section className="py-56 lg:py-68">
          <div className="flex flex-col lg:gap-8">
            <h1 className="font-display text-lg font-bold md:text-2xl lg:text-4xl">
              Why Choose Us
            </h1>
            <p className="font-body text-sm text-black-secondary font-semibold md:text-lg lg:text-2xl lg:max-w-2xl">
              We get it — staying on top of your health goals can be tough.
              That’s why we’ve made it super easy for you.
            </p>
          </div>
          <div className="mt-16 flex flex-col lg:-mt-80 lg:justify-around">
            <div className="lg:flex lg:flex-row lg:gap-28">
              <ChooseUsCards />
              <ChooseUsCardsTwo />
            </div>
            <div className="lg:flex lg:justify-start lg:-mt-100">
              <ChooseUsCardsThree />
            </div>
            <div className="lg:flex lg:flex-col">
              <ChooseUsCardsFour />
              <ChooseUsCardsFive />
            </div>
          </div>
        </section>
        <section className="full-bleed py-52 bg-hero-secondary lg:py-96">
          <div className="main-container flex flex-col gap-16 lg:align-center lg:justify-around">
            <div className="flex flex-col gap-12">
              <div className="lg:flex lg:flex-col lg:gap-12">
                <h1 className="font-display text-lg font-bold md:text-2xl lg:text-4xl">
                  Meal Plan Highlights
                </h1>
                <p className="hidden text-black-secondary font-medium lg:text-2xl lg:max-w-md">
                  Our meal plans are all about making it easy for you to eat
                  healthy and reach your fitness goals. Whether you want to lose
                  weight, gain muscle, or just feel better, we’ve got you
                  covered. We use fresh, high-quality ingredients and our meals
                  are designed by experts to fit your needs. With flexible
                  delivery options and meals delivered right on time, staying on
                  track has never been this simple or stress-free!
                </p>
              </div>
              <div className="lg:hidden xl:hidden">
                <img
                  src={MealPlanHighlightsImage}
                  alt="Meal Plan Highlights"
                  loading="lazy"
                  className="w-full h-156 object-cover rounded-xl md:h-[332px]"
                />
              </div>
            </div>
            <div className="flex lg:flex-row lg:gap-40">
              <div className="flex flex-col gap-20">
                <p className="font-body text-sm text-black-secondary lg:text-2xl lg:mt-4">
                  Our meal plans are all about making it easy for you to eat
                  healthy and reach your fitness goals. Whether you want to lose
                  weight, gain muscle, or just feel better, we’ve got you
                  covered. We use fresh, high-quality ingredients and our meals
                  are designed by experts to fit your needs. With flexible
                  delivery options and meals delivered right on time, staying on
                  track has never been this simple or stress-free!
                </p>
                <div>
                  <Link to="/meal-plans">
                    <Button
                      data-testid="browse-meal-btn"
                      size="xs"
                      className="lg:text-lg lg:mt-32"
                    >
                      Browse Meal Plans
                      <ArrowRight />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="hidden lg:block">
                <img
                  src={MealPlanHighlightsImage}
                  alt="Meal Plan Highlights"
                  loading="lazy"
                  className="lg:rounded-xl lg:max-w-md"
                />
              </div>
            </div>
          </div>
        </section>
        <section className="py-56 lg:pt-96 lg:pb-104">
          <div className="">
            <h1 className="font-display text-lg font-bold md:text-2xl lg:text-4xl">
              How It Works
            </h1>
            <p className="font-body text-sm text-black-secondary font-semibold md:text-lg lg:text-2xl lg:max-w-2xl">
              Eating better made simple! We’ll handle the meal planning and
              delivery — you just enjoy delicious, personalized meals.
            </p>
          </div>
          <div className="flex flex-col gap-12 items-center justify-center lg:hidden">
            <div className="flex flex-row mt-24 gap-2">
              <HowItWorksCard />
              <HowItWorksCardTwo />
            </div>
            <div className="flex flex-row gap-2">
              <HowItWorksCardThree />
              <HowItWorksCardFour />
            </div>
          </div>
          <div className="hidden lg:flex lg: lg:columns-4 lg:relative lg:justify-around">
            <div className="lg:absolute lg:-left-12 lg:-bottom-[588px]">
              <img
                src={ArrowOneImage}
                alt="Arrow One"
                loading="lazy"
                className="lg:rotate-x-368 lg:rotate-y-20 lg:-rotate-z-10 lg:w-xs lg:h-172"
              />
            </div>
            <div className="lg:absolute lg:right-[432px] lg:-bottom-[372px]">
              <img
                src={ArrowTwoImage}
                alt="Arrow Two"
                loading="lazy"
                className="lg:rotate-x-336 lg:-rotate-z-8 lg:w-68"
              />
            </div>
            <div className="lg:absolute lg:right-112 lg:top-32">
              <img
                src={ArrowThreeImage}
                alt="Arrow Three"
                loading="lazy"
                className="lg:h-132 lg:rotate-x-356 lg:rotate-y-25 lg:w-[324px] lg:rotate-z-8"
              />
            </div>
          </div>
          <div className="hidden lg:flex lg:flex-row lg:gap-2.5 lg:mt-36 lg:justify-around">
            <div className="pt-80">
              <HowItWorksCard />
            </div>
            <div className="pt-156">
              <HowItWorksCardTwo />
            </div>
            <div className="pt-108">
              <HowItWorksCardThree />
            </div>
            <div className="pt-40">
              <HowItWorksCardFour />
            </div>
          </div>
        </section>
        <section className="full-bleed pt-80 pb-96 bg-hero-secondary">
          <div className="main-container">
            <h1 className="font-display text-lg font-bold md:text-2xl lg:text-4xl">
              What Customer Says About Us
            </h1>
            <p className="font-body text-sm text-black-secondary font-semibold md:text-lg lg:text-2xl lg:max-w-2xl">
              See how our customers are enjoying their meals and reaching their
              health goals!
            </p>
          </div>
          <div className="lg:mt-32">
            <CustomerReviewCard />
          </div>
        </section>
        <section className="py-80 md:py-112 lg:py-140">
          <div className="flex flex-col gap-16 items-center justify-center text-center lg:gap-20">
            <div className="flex flex-col gap-12">
              <h1 className="font-display text-lg font-bold max-w-200 md:text-3xl md:max-w-xs lg:text-3xl lg:max-w-2xs">
                Start your meal plan today!
              </h1>
            </div>
            <div className="flex flex-col gap-32">
              <p className="font-body text-sm text-black-secondary font-semibold max-w-3xs md:text-lg md:max-w-xs lg:text-2xl lg:max-w-2xs">
                They made the switch to better, healthier meals — and never
                looked back. Be part of the MTG community.
              </p>

              <div className="">
                <Link to="/meal-plans">
                  <Button
                    data-testid="browse-meal-btn"
                    size="xs"
                    className="lg:text-lg"
                  >
                    Order Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
          <div className="hidden lg:flex justify-center gap-[340px] -mt-[320px]">
            <div className="">
              <img
                src={PhotoOneImg}
                alt="Customer photo"
                loading="lazy"
                className="h-[368px] rounded-2xl lg:-rotate-z-10"
              />
            </div>
            <div className="hidden lg:flex">
              <img
                src={PhotoTwoImg}
                alt="Customer photo"
                loading="lazy"
                className="h-[368px] w-[268px] rounded-2xl lg:rotate-z-10"
              />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
