import { Button } from "@/components/ui/button";
import HeroSectionImage from "@/assets/images/home-hero.png";

export default function HomePage() {
  return (
    <main className="py-56">
      <section className="main-container flex justify-center">
        <div className="flex flex-col">
          <div className="flex flex-col items-center gap-24">
            <div className="flex flex-col gap-16">
              <h1 className="font-display text-5xl max-w-md text-center">The Meal Plan that Plans for You.</h1>
                <p className="font-body text-lg max-w-md text-center text-black-secondary font-semibold">
                  Stay on track with personalized meal plans crafted for your lifestyle and goals.
                </p>
            </div>
            <div className="">
              <Button size="lg">Get Started</Button>
            </div>
          </div>
          <div>
            <img src={HeroSectionImage} alt="Home Hero" className="w-[620px] h-[420px]" />
          </div>
        </div>
      </section>
    </main>
  )
}
