import { Card, CardContent } from "@/components/ui/card";
import CardFour from "@/assets/images/cardFour.png";

export default function ChooseUsCardsFour() {
  return (
    <div className="flex lg:justify-end lg:-mt-108">
      <Card className="py-20 px-8 bg-card-one border-none shadow-md w-full md:h-148 lg:h-[348px] lg:w-[368px]">
        <CardContent className="p-0 m-0 flex items-center gap-4 lg:text-center lg:flex-col-reverse">
          <div className="flex-1">
            <h2 className="font-display text-[11.5px] font-bold mb-2 md:text-base lg:text-xl">
              Your Wellness Partner
            </h2>
            <p className="font-body text-[9.5px] text-black-secondary font-medium md:text-sm lg:text-lg lg:max-w-xs">
              We're here to help you live healthier, without the hassle. We’re
              more than just meals — we’re here to support your fitness journey
              every step of the way.
            </p>
          </div>

          <div className="">
            <img
              src={CardFour}
              alt="CardFour"
              className="w-68 h-68 object-contain pointer-events-none md:w-100 lg:w-120 lg:h-120"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
