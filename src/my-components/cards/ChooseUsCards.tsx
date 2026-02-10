import { Card, CardContent } from "@/components/ui/card";
import CardOne from "@/assets/images/cardOne.png";

export default function ChooseUsCards() {
  return (
    <div className="py-12 flex flex-row gap-3 items-center">
      <div>
        <Card className="w-112 h-128 p-16 flex items-center justify-center bg-card-one border-none shadow-md md:w-220 md:h-148 lg:w-[292px] lg:h-212">
          <CardContent className="p-0 m-0 flex items-center justify-center">
            <img
              src={CardOne}
              alt="cardOne"
              className="w-full h-88 object-contain rounded-lg pointer-events-none lg:h-124"
            />
          </CardContent>
        </Card>
      </div>
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-[11.5px] font-bold md:text-base lg:text-xl">
          Meal Plans That Fit Your Goals
        </h2>
        <p className="font-body text-[9.5px] text-black-secondary font-medium md:text-sm lg:text-lg">
          Whether you're looking to lose weight, build muscle, or just eat
          better, we create personalized meal plans just for you. No guessing,
          no stress.
        </p>
      </div>
    </div>
  );
}
