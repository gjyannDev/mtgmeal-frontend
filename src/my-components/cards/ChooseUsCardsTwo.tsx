import { Card, CardContent } from "@/components/ui/card";
import CardTwo from "@/assets/images/cardTwo.png";

export default function ChooseUsCardsTwo() {
  return (
    <div className="flex lg:justify-end lg:mt-140">
      <Card className="py-20 px-8 bg-card-one border-none shadow-md w-full md:h-148 lg:h-[348px] lg:w-[368px] lg:flex-none">
        <CardContent className="p-0 m-0 flex items-center gap-3 lg:text-center lg:flex-col-reverse">
          <div className="flex-1">
            <h2 className="font-display text-[11.5px] font-bold mb-2 md:text-base lg:text-xl ">
              Reliable Delivery, Every Time
            </h2>
            <p className="font-body text-[9.5px] text-black-secondary font-medium md:text-sm lg:text-lg lg:max-w-xs">
              We make sure your meals arrive fresh and on time, so you never have to worry about missing a meal or a workout.
            </p>
          </div>
          <div>
            <img
              src={CardTwo}
              alt="CardTwo"
              className="w-68 h-68 object-contain pointer-events-none md:w-100 lg:w-120 lg:h-120"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
