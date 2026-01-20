import { Card, CardContent } from "@/components/ui/card";
import CardThree from "@/assets/images/cardThree.png";

export default function ChooseUsCardsThree() {
  return (
    <div className="py-12 flex flex-row gap-3 items-center">
      <div>
        <Card className="w-112 h-128 p-16 flex items-center justify-center bg-card-one border-none shadow-md md:w-220 md:h-148">
          <CardContent className="p-0 m-0 flex items-center justify-center">
            <img
              src={CardThree}
              alt="CardThree"
              className="w-full h-88 object-contain rounded-lg"
            />
          </CardContent>
        </Card>
      </div>
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-[11.5px] font-bold md:text-base">
          Simple and Secure Ordering
        </h2>
        <p className="font-body text-[9.5px] text-black-secondary font-medium md:text-sm">
          Ordering is quick, easy, and secure. Plus, with automated updates and
          reminders, you’ll always stay on track with your plan.
        </p>
      </div>
    </div>
  );
}
