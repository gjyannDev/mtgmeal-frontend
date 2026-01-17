import { Card, CardContent } from "@/components/ui/card";
import Nutrition from "@/assets/images/Nutrition.png";

export default function HowItWorksCardTwo() {
  return (
    <div className="flex items-center ">
      <div>
        <Card className="py-[49px] px-12 w-full bg-card-two border-none rounded-none">
          <CardContent className="p-0 m-0 flex flex-col items-center text-center ">
            <div>
              <div className="flex flex-col gap-12">
                <img
                  src={Nutrition}
                  alt="Nutrition"
                  className="w-full h-40 object-contain"
                />
                <h2 className="font-display text-[12.5px] font-bold">
                  Get Your Plan
                </h2>
              </div>
              <p className="font-body text-[11px] text-black-secondary font-medium max-w-xs">
                We’ll create a meal plan based on what you need and what you
                like.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
