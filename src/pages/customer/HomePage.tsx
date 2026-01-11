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
    <main className="py-56 overflow-x-hidden">
      <section className="main-container flex justify-center pb-56">
        <div className="flex flex-col">
          <div className="flex flex-col items-center gap-24">
            <div className="flex flex-col gap-16">
              <h1 className="font-display text-5xl max-w-md text-center">
                The Meal Plan that Plans for You.
              </h1>
              <p className="font-body text-lg max-w-md text-center text-black-secondary font-semibold">
                Stay on track with personalized meal plans crafted for your
                lifestyle and goals.
              </p>
            </div>
            <div className="">
              <Link to="/meal-plans">
                <Button data-testid="browse-meal-btn" size="md">
                  Get Started
                  <ArrowRight />
                </Button>
              </Link>
            </div>
          </div>
          <div>
            <img
              src={HeroSectionImage}
              alt="Home Hero"
              className="w-full max-w-[632px] h-[420px] lg:max-w-[612px] lg:h-[388px] object-cover"
            />
          </div>
        </div>
      </section>
      <section className="py-108">
        <div className="flex flex-col gap-8">
          <h1 className="font-display text-4xl">Why Choose Us</h1>
          <p className="font-body text-lg max-w-lg text-black-secondary font-semibold xl:max-w-3xl">
            We get it — staying on top of your health goals can be tough. That’s
            why we’ve made it super easy for you.
          </p>
        </div>
        <div className="flex justify-between lg:gap-40">
          <div>
            <ChooseUsCards />
            <ChooseUsCardsTwo />
            <ChooseUsCardsThree />
          </div>
          <div className="flex flex-col ">
            <ChooseUsCardsFour />
            <ChooseUsCardsFive />
          </div>
        </div>
      </section>
      <section className="py-88 bg-hero-secondary">
        <div className="flex justify-between items-center">
          <div>
            <div className="flex flex-col gap-8 ">
              <h1 className="font-display text-4xl">Meal Plan Highlights</h1>
              <p className="font-body text-lg max-w-xl text-black-secondary xl:max-w-2xl lg:max-w-md">
                Our meal plans are all about making it easy for you to eat
                healthy and reach your fitness goals. Whether you want to lose
                weight, gain muscle, or just feel better, we’ve got you covered.
                We use fresh, high-quality ingredients and our meals are
                designed by experts to fit your needs. With flexible delivery
                options and meals delivered right on time, staying on track has
                never been this simple or stress-free!
              </p>
            </div>
            <div className="mt-32">
              <Link to="/meal-plans">
                <Button data-testid="browse-meal-btn" size="md">
                  Browse Meal Plans
                  <ArrowRight />
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex justify-end">
            <img
              src={MealPlanHighlightsImage}
              alt="Home Hero"
              className="w-full max-w-[516px] h-[340px] rounded-2xl xl:max-w-[588px] xl:h-[364px] lg:max-w-[456px] lg:h-[316px] object-cover"
            />
          </div>
        </div>
      </section>
      <section className="py-108 bg-background overflow-visible">
        <div className="flex flex-col gap-8">
          <h1 className="font-display text-4xl">How It Works</h1>
          <p className="font-body text-lg max-w-xl text-black-secondary font-semibold xl:max-w-3xl">
            Eating better made simple! We’ll handle the meal planning and
            delivery — you just enjoy delicious, personalized meals.
          </p>
        </div>
        <div className="relative">
          <div className="absolute -bottom-48 -left-16 -translate-x-4 xl:-left-10 lg:-left-12 lg:-bottom-44 hidden lg:block">
            <img
              src={ArrowOneImage}
              alt="Arrow One"
              className="rotate-x-368 rotate-y-20 -rotate-z-10 xl:w-md xl:h-156 lg:w-xs lg:h-172 hidden lg:block"
            />
          </div>
          <div className="absolute bottom-148 right-[540px] xl:right-[620px] lg:right-[432px] lg:bottom-196 hidden lg:block">
            <img
              src={ArrowTwoImage}
              alt="Arrow Two"
              className="w-104 rotate-x-336 -rotate-z-8 xl:w-108 lg:w-76"
            />
          </div>
          <div className="absolute top-32 right-156 xl:right-172 lg:right-112 lg:top-36 hidden lg:block">
            <img
              src={ArrowThreeImage}
              alt="Arrow Three"
              className="w-[412px] h-132 rotate-x-356 rotate-y-25 rotate-z-5 xl:w-[412px] lg:w-[324px] lg:rotate-z-6"
            />
          </div>
          <div className="columns-4">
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
        </div>
      </section>
      <section className="py-108 bg-hero-secondary">
        <div className="flex flex-col gap-8">
          <h1 className="font-display text-4xl">What Customer Says About Us</h1>
          <p className="font-body text-lg max-w-xl text-black-secondary font-semibold xl:max-w-3xl">
            See how our customers are enjoying their meals and reaching their
            health goals!
          </p>
        </div>
        <div>
          <CustomerReviewCard />
        </div>
      </section>
      <section className="py-108 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col text-center items-center gap-8">
            <div className="flex flex-col text-center items-center mt-88 xl:gap-4">
              <h1 className="font-display text-3xl">
                Start your meal plan today!
              </h1>
              <p className="font-body text-lg max-w-3xs text-black-secondary font-semibold xl:max-w-xs">
                They made the switch to better, healthier meals — and never
                looked back. Be part of the MTG community.
              </p>
            </div>
            <div className="flex justify-center mt-56 xl:mt-40">
              <Link to="/meal-plans">
                <Button data-testid="browse-meal-btn" size="md">
                  Order Now
                </Button>
              </Link>
            </div>
          </div>

          {/* Images area: use a responsive grid for alignment */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-20 min-h-[420px] md:min-h-[520px] items-center">
            <div className="flex justify-start">
              <img
                src={PhotoOneImg}
                alt="Image One"
                className="w-[254px] h-[360px] rounded-2xl -rotate-8 transform md:w-[280px] md:h-[396px] md:-translate-y-24"
              />
            </div>

            <div className="flex justify-end">
              <img
                src={PhotoTwoImg}
                alt="Image Two"
                className="w-[254px] h-[360px] rounded-2xl rotate-2 transform md:w-[280px] md:h-[396px] md:translate-y-24"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
