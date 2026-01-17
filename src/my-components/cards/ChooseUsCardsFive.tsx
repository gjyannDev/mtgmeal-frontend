import { Card, CardContent } from "@/components/ui/card";
import CardFive from "@/assets/images/cardFive.png";

export default function ChooseUsCardsFive() {
  return (
    <div className="flex">
      <Card className="py-20 px-8 bg-card-one border-none shadow-md w-full">
        <CardContent className="p-0 m-0 flex items-center gap-3 ">
          <div className="flex-1">
            <h2 className="font-display text-[11.5px] font-bold mb-2">
              Your Wellness Partner
            </h2>
            <p className="font-body text-[9.5px] text-black-secondary font-medium">
              We're here to help you live healthier, without the hassle. We’re
              more than just meals — we’re here to support your fitness journey
              every step of the way.
            </p>
          </div>
          <div>
            <img
              src={CardFive}
              alt="CardFive"
              className="w-68 h-68 object-contain"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
