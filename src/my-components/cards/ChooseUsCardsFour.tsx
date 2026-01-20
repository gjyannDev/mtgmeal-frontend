import { Card, CardContent } from "@/components/ui/card";
import CardFour from "@/assets/images/cardFour.png";

export default function ChooseUsCardsFour() {
  return (
    <div className="flex">
      <Card className="py-20 px-8 bg-card-one border-none shadow-md w-full md:h-148">
        <CardContent className="p-0 m-0 flex items-center gap-4">
          <div className="flex-1">
            <h2 className="font-display text-[11.5px] font-bold mb-2 md:text-base">
              Hassle-Free and Convenient
            </h2>
            <p className="font-body text-[9.5px] text-black-secondary font-medium md:text-sm">
              Forget about meal prep and grocery shopping. We’ve got you covered
              with delicious meals delivered straight to your door. All you have
              to do is eat!
            </p>
          </div>

          <div className="">
            <img
              src={CardFour}
              alt="CardFour"
              className="w-68 h-68 object-contain md:w-100"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
