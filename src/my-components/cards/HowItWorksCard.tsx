import { Card, CardContent } from "@/components/ui/card";
import Goals from "@/assets/images/goals.png";

export default function HowItWorksCard() {
  return (
    <div className="flex items-center ">
      <div>
        <Card className="py-[41px] px-12 w-full bg-card-two border-none rounded-none">
          <CardContent className="p-0 m-0 flex flex-col items-center text-center ">
            <div>
              <div className="flex flex-col gap-12">
                <img
                  src={Goals}
                  alt="Goals"
                  className="w-full h-40 object-contain"
                />
                <h2 className="font-display text-[12.5px] font-bold">
                  Set Your Goals
                </h2>
              </div>
              <p className="font-body text-[11px] text-black-secondary font-medium max-w-xs">
                Tell us what you're aiming for — whether it's weight loss,
                muscle gain, or just eating healthier.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
