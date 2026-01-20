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
    <main className="py-40">
      <section className="main-container justify-center pb-56 md:py-48">
        <div className="flex flex-col">
          <div className="flex flex-col items-center gap-32">
            <div className="flex flex-col gap-12 md:max-w-lg">
              <h1 className="font-bold font-display text-2xl text-center md:text-3xl">
                The Meal Plan that Plans for You.
              </h1>
              <p className="font-body text-base text-center text-black-secondary font-semibold md:text-lg">
                Stay on track with personalized meal plans crafted for your
                lifestyle and goals.
              </p>
            </div>
            <div className="">
              <Link to="/meal-plans">
                <Button data-testid="browse-meal-btn" size="xs">
                  Get Started
                  <ArrowRight />
                </Button>
              </Link>
            </div>
          </div>
          <div className="mt-40 md:mt-52">
            <img
              src={HeroSectionImage}
              alt="Home Hero"
              className="w-full h-156 object-cover md:h-[388px]"
            />
          </div>
        </div>
      </section>
      <section className="py-56">
        <div className="">
          <h1 className="font-display text-lg font-bold md:text-2xl">
            Why Choose Us
          </h1>
          <p className="font-body text-sm text-black-secondary font-semibold md:text-lg">
            We get it — staying on top of your health goals can be tough. That’s
            why we’ve made it super easy for you.
          </p>
        </div>
        <div className="mt-16 flex flex-col gap-4">
          <ChooseUsCards />
          <ChooseUsCardsFour />
          <ChooseUsCardsTwo />
          <ChooseUsCardsFive />
          <ChooseUsCardsThree />
        </div>
      </section>
      <section className="py-52 bg-hero-secondary">
        <div className="flex flex-col gap-16">
          <div className="flex flex-col gap-12">
            <h1 className="font-display text-lg font-bold md:text-2xl">
              Meal Plan Highlights
            </h1>
            <img
              src={MealPlanHighlightsImage}
              alt="Home Hero"
              className="w-full h-156 object-cover rounded-xl md:h-[332px]"
            />
          </div>
          <div className="flex flex-col gap-20">
            <p className="font-body text-sm text-black-secondary font-medium md:text-lg">
              Our meal plans are all about making it easy for you to eat healthy
              and reach your fitness goals. Whether you want to lose weight,
              gain muscle, or just feel better, we’ve got you covered. We use
              fresh, high-quality ingredients and our meals are designed by
              experts to fit your needs. With flexible delivery options and
              meals delivered right on time, staying on track has never been
              this simple or stress-free!
            </p>
            <div>
              <Link to="/meal-plans">
                <Button data-testid="browse-meal-btn" size="xs">
                  Browse Meal Plans
                  <ArrowRight />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="py-56">
        <div className="">
          <h1 className="font-display text-lg font-bold md:text-2xl">
            How It Works
          </h1>
          <p className="font-body text-sm text-black-secondary font-semibold md:text-lg">
            Eating better made simple! We’ll handle the meal planning and
            delivery — you just enjoy delicious, personalized meals.
          </p>
        </div>
        <div className="flex flex-col gap-12 items-center justify-center">
          <div className="flex flex-row mt-24 gap-2">
            <HowItWorksCard />
            <HowItWorksCardTwo />
          </div>
          <div className="flex flex-row gap-2">
            <HowItWorksCardThree />
            <HowItWorksCardFour />
          </div>
        </div>
      </section>
      <section className="py-56 bg-hero-secondary">
        <div className="">
          <h1 className="font-display text-lg font-bold md:text-2xl">
            What Customer Says About Us
          </h1>
          <p className="font-body text-sm text-black-secondary font-semibold md:text-lg">
            See how our customers are enjoying their meals and reaching their
            health goals!
          </p>
        </div>
        <div>
          <CustomerReviewCard />
        </div>
      </section>
      <section className="py-80 md:py-112">
        <div className="flex flex-col gap-16 items-center justify-center text-center">
          <div className="flex flex-col gap-12">
            <h1 className="font-display text-lg font-bold max-w-200 md:text-3xl md:max-w-xs">
              Start your meal plan today!
            </h1>
          </div>
          <div className="flex flex-col gap-32">
            <p className="font-body text-sm text-black-secondary font-semibold max-w-3xs md:text-lg md:max-w-xs">
              They made the switch to better, healthier meals — and never looked
              back. Be part of the MTG community.
            </p>

            <div className="">
              <Link to="/meal-plans">
                <Button data-testid="browse-meal-btn" size="xs">
                  Order Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
