import { Button } from "@/components/ui/button";
import HeroSectionImage from "@/assets/images/home-hero.png";
import { ArrowRight } from "lucide-react";
import ChooseUsCards from "@/my-components/cards/ChooseUsCards";
import ChooseUsCardsTwo from "@/my-components/cards/ChooseUsCardsTwo";
import ChooseUsCardsThree from "@/my-components/cards/ChooseUsCardsThree";
import ChooseUsCardsFour from "@/my-components/cards/ChooseUsCardsFour";
import ChooseUsCardsFive from "@/my-components/cards/ChooseUsCardsFive";

export default function HomePage() {
  return (
    <main className="py-56">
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
              <Button size="md">
                Get Started
                <ArrowRight />
              </Button>
            </div>
          </div>
          <div>
            <img
              src={HeroSectionImage}
              alt="Home Hero"
              className="w-[632px] h-[420px]"
            />
          </div>
        </div>
      </section>
      <section className="py-108">
        <div>
          <h1 className="font-display text-4xl">Why Choose Us</h1>
          <p className="font-body text-lg max-w-lg text-black-secondary font-semibold">
            We get it — staying on top of your health goals can be tough. That’s
            why we’ve made it super easy for you.
          </p>
        </div>
        <div className="flex justify-between">
          <div>
            <ChooseUsCards />
            <ChooseUsCardsTwo />
            <ChooseUsCardsThree />
          </div>
          <div>
            <ChooseUsCardsFour />
            <ChooseUsCardsFive />
          </div>
        </div>
      </section>
    </main>
  );
}
