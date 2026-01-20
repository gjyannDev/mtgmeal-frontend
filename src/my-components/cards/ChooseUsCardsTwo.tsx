import { Card, CardContent } from "@/components/ui/card";
import CardTwo from "@/assets/images/cardTwo.png";

export default function ChooseUsCardsTwo() {
  return (
    <div className="py-12 flex flex-row gap-3 items-center">
      <div>
        <Card className="w-112 h-128 p-16 flex items-center justify-center bg-card-one border-none shadow-md md:w-220 md:h-148">
          <CardContent className="p-0 m-0 flex items-center justify-center">
            <img
              src={CardTwo}
              alt="cardTwo"
              className="w-full h-88 object-contain rounded-lg"
            />
          </CardContent>
        </Card>
      </div>
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-[11.5px] font-bold md:text-base">
          Reliable Delivery, Every Time
        </h2>
        <p className="font-body text-[9.5px] text-black-secondary font-medium md:text-sm">
          We make sure your meals arrive fresh and on time, so you never have to
          worry about missing a meal or a workout.
        </p>
      </div>
    </div>
  );
}
