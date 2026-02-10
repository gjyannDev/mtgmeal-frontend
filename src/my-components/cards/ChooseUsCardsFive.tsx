import { Card, CardContent } from "@/components/ui/card";
import CardFive from "@/assets/images/cardFive.png";

export default function ChooseUsCardsFive() {
  return (
    <div className="py-16 flex flex-row gap-3 items-center lg:mr-auto lg:-mt-228">
      <div>
        <Card className="w-112 h-128 p-16 flex items-center justify-center bg-card-one border-none shadow-md md:w-220 md:h-148 lg:w-[292px] lg:h-212">
          <CardContent className="p-0 m-0 flex items-center justify-center ">
            <img
              src={CardFive}
              alt="cardFive"
              className="w-full h-88 object-contain rounded-lg pointer-events-none lg:h-124"
            />
          </CardContent>
        </Card>
      </div>
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-[11.5px] font-bold md:text-base lg:text-xl lg:max-w-200">
          Hassle-Free and Convenient
        </h2>
        <p className="font-body text-[9.5px] text-black-secondary font-medium md:text-sm lg:text-lg lg:max-w-220">
          Forget about meal prep and grocery shopping. We’ve got you covered
          with delicious meals delivered straight to your door. All you have to
          do is eat!
        </p>
      </div>
    </div>
  );
}
