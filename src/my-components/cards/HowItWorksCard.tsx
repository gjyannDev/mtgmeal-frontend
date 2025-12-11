import { Card, CardContent } from "@/components/ui/card";
import Goals from "@/assets/images/goals.png";

export default function HowItWorksCard() {
  return (
    <div className="pt-48 flex max-w-2xl items-center ">
      <div>
        <Card className="py-64 px-32 w-3xs  bg-card-two border-none rounded-none xl:w-2xs lg:w-228">
          <CardContent className="p-0 m-0 flex flex-col items-center text-center ">
            <img src={Goals} alt="Goals" className="px-68 lg:max-w-196" />
            <h2 className="font-display text-xl max-w-xs mt-32">
              Set Your Goals
            </h2>
            <p className="font-body text-base max-w-216 text-black-secondary mt-16 ">
              Tell us what you're aiming for — whether it's weight loss, muscle
              gain, or just eating healthier.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
