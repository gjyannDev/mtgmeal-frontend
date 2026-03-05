import { Helmet } from "react-helmet-async";
import WeeklyMenuImageOne from "@/assets/images/WeeklyMenuImageOne.png";
import ImageTwo from "@/assets/images/WeeklyMenuImageTwo.png";
import ImageThree from "@/assets/images/WeeklyMenuImageThree.png";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ImageFour from "@/assets/images/WeeklyMenuImageFour-mb.jpg";
import MealPlanImageCard from "@/my-components/cards/MealPlanImageCard";

export default function WeeklyMenuPage() {
  return (
    <>
      <Helmet>
        <title>Weekly Menu | MTG Meal</title>
      </Helmet>
      <main>
        <section
          className="full-bleed bg-cover bg-center h-[288px] md:h-[300px] lg:h-[420px] xl:h-[500px]"
          style={{ backgroundImage: `url(${WeeklyMenuImageOne})` }}
        >
          <div className="main-container pt-164 text-white lg:pt-208 flex flex-col lg:gap-8 xl:gap-12 xl:pt-256 gap-0.5">
            <h1 className="font-display text-lg font-bold md:text-2xl lg:text-4xl xl:text-5xl">
              Weekly Menu
            </h1>
            <p className="text-sm font-medium md:text-base md:max-w-sm lg:text-2xl lg:max-w-lg xl:text-3xl xl:max-w-2xl">
              New meals are out this week! Enjoy tasty, healthy convenience —
              order now from MTG Meal Plan and get nutritious, ready to eat
              meals made just for you.
            </p>
          </div>
        </section>
        <section className="pt-68 pb-56 bg-text-white lg:py-88 xl:py-120">
          <div className="flex flex-col gap-20 md:gap-28">
            <div className="flex flex-col gap-16 md:flex-row md:gap-44 md:items-center">
              <div className="-mx-16 sm:-mx-24 md:mx-0 md:flex-1">
                <img
                  src={ImageTwo}
                  alt="ImageTwo"
                  className="w-full object-cover rounded-xl"
                />
              </div>
              <div className="flex flex-row justify-between md:flex-col md:flex-1 xl:gap-48">
                <div className="flex flex-col gap-0.5 md:gap-4 lg:gap-12 xl:gap-16">
                  <h1 className="font-display text-sm font-bold md:text-2xl lg:text-4xl xl:text-6xl">
                    Plan
                  </h1>
                  <div className="flex flex-col gap-1 xl:gap-12">
                    <p className="font-body text-xs md:text-lg lg:text-2xl xl:text-4xl">
                      Lifestyle Plan
                    </p>
                    <ul className="list-disc list-inside font-body text-[10px] font-semibold ml-4 md:text-base lg:text-xl xl:text-3xl">
                      <div className="flex flex-row gap-32 md:gap-96 xl:gap-156">
                        <div>
                          <li>1200cals</li>
                          <li>1500cals</li>
                          <li>1800cals</li>
                        </div>
                        <div>
                          <li>2200cals</li>
                          <li>2500cals</li>
                        </div>
                      </div>
                    </ul>
                  </div>
                </div>
                <div>
                  <div className="flex flex-col gap-1 mt-[21.5px] xl:gap-12">
                    <p className="font-body text-xs md:text-lg lg:text-2xl xl:text-4xl">
                      High Protein Plan
                    </p>
                    <ul className="list-disc list-inside font-body text-[10px] font-semibold ml-4 md:text-base lg:text-xl xl:text-3xl">
                      <li>1200cals</li>
                      <li>1800cals</li>
                      <li>2500cals</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-16 md:flex-row-reverse md:items-center">
              <div className="-mx-16 sm:-mx-24 md:mx-0 md:flex-1">
                <img
                  src={ImageThree}
                  alt="ImageThree"
                  className="w-full object-cover rounded-xl"
                />
              </div>
              <div className="flex flex-col gap-12 md:flex-1 md:gap-20 lg:gap-28 xl:gap-40">
                <div className="flex flex-row justify-between">
                  <div className="flex flex-col md:gap-4 lg:gap-12 xl:gap-16">
                    <h1 className="font-display text-sm font-bold md:text-2xl lg:text-4xl xl:text-6xl">
                      Schedule
                    </h1>
                    <div className="flex flex-col gap-1 md:gap-12 xl:gap-16">
                      <p className="font-body text-[11.5px] md:text-base lg:text-xl xl:text-3xl">
                        Now accepting orders for October 13 - 17!
                      </p>
                      <div>
                        <ul className="list-disc list-inside font-body text-[10px] font-semibold ml-4 md:text-base lg:text-xl xl:text-3xl">
                          <li>Collection of Oders: Sat – Sun</li>
                          <li>Cut off of Orders: Sunday, 5:00PM</li>
                          <li>Delivery: Mon – Fri, 6AM</li>
                          <li>Pickup: Mon – Fri, 9AM–5PM</li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-body text-[11.5px] font-semibold md:text-base lg:text-xl xl:text-3xl">
                          Don’t forget to sign up first before placing your
                          orders to avoid any errors.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="">
                  <Link to="/meal-plans">
                    <Button
                      data-testid="browse-meal-btn"
                      size="sm"
                      className="text-xs md:text-base lg:text-xl xl:text-3xl"
                    >
                      Pick Your Meal
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="full-bleed pt-56 pb-1 bg-hero-secondary lg:pt-80 lg:pb-8 xl:pt-112 xl:pb-40">
          <div className="main-container flex flex-col lg:gap-8">
            <h1 className="font-display text-lg font-bold md:text-2xl lg:text-4xl xl:text-5xl">
              Subscription Information
            </h1>
            <p className="font-body text-sm text-black-secondary font-semibold md:text-lg md:max-w-md lg:text-2xl lg:max-w-xl xl:text-3xl xl:max-w-2xl">
              Select your calorie plan and enjoy free delivery perks when you
              stay subscribed.
            </p>
          </div>
          <div className="main-container">
            <div className="flex justify-center mt-32 md:justify-end md:mr-64 lg:mx-80 lg:mt-72 xl:mx-104">
              <img
                src={ImageFour}
                alt="ImageFour"
                className="w-full max-w-md rounded-lg object-cover"
              />
            </div>
            <div className="my-88 bg-red-primary w-full h-[364px] rounded-xl md:h-[364px] lg:my-140 lg:h-[468px] xl:h-[540px]">
              <div className="py-108 flex flex-col gap-12 md:ml-40 md:gap-32 lg:mx-64 lg:gap-40 xl:gap-60 xl:mx-80">
                <div className="flex flex-col gap-4 md:-mt-48 lg:-mt-32 lg:gap-12 xl:-mt-4">
                  <h1 className="font-display text-sm font-bold md:text-2xl lg:text-4xl xl:text-5xl">
                    High Protein Plan
                  </h1>
                  <div>
                    <ul className="list-disc list-inside font-body text-[11px] font-semibold ml-4 md:text-base lg:text-xl xl:text-3xl">
                      <li>1200calsHP | 2: 2400+df</li>
                      <li>1800calsHP | 3: 3500+df</li>
                      <li>2500calsHP | 4: 4800+df</li>
                    </ul>
                  </div>
                </div>
                <div className="flex flex-col gap-8 md:mr-12 md:flex-row md:gap-32  lg:flex-row lg:mt-20 lg:gap-128 xl:flex-row xl:gap-128">
                  <div className="flex flex-col gap-0.5 lg:gap-8">
                    <h1 className="font-display text-sm font-bold md:text-lg lg:text-2xl xl:text-4xl">
                      Promo 1:
                    </h1>
                    <p className="font-body text-[11.5px] md:text-base lg:text-xl xl:text-3xl">
                      FREE delivery for 1800 to 2500cals minimum of 4 weeks
                      membership
                    </p>
                  </div>
                  <div className="flex flex-col gap-0.5 lg:gap-8">
                    <h1 className="font-display text-sm font-bold md:text-lg lg:text-2xl xl:text-4xl">
                      Promo 2:
                    </h1>
                    <p className="font-body text-[11.5px] md:text-base lg:text-xl xl:text-3xl">
                      FREE delivery for 1200 to 1500cals when you avail minimum
                      of 5 weeks membership
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="pt-64 md:pt-76 lg:pt-88 xl:pt-112">
          <div className="flex flex-col gap-20 md:gap-12">
            <div className="flex flex-col lg:gap-8">
              <h1 className="font-display text-lg font-bold md:text-2xl lg:text-4xl xl:text-5xl">
                Meal Plan
              </h1>
              <p className="font-body text-sm text-black-secondary font-semibold md:text-lg md:max-w-md lg:text-2xl lg:max-w-xl xl:text-3xl xl:max-w-2xl">
                Your favorites, refreshed weekly.
              </p>
            </div>
            <div className="flex flex-col gap-8 md:flex-row md:gap-32">
              <div className="md:mt-136 lg:mt-220 xl:mt-[280px]">
                <p className="font-body text-sm md:text-base lg:text-xl xl:text-3xl">
                  Browse our rotating selection of wholesome, ready to eat meals
                  designed to fit your goals — from high-protein to lifestyle
                  balance.
                </p>
              </div>
              <div>
                <MealPlanImageCard />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
