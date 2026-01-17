import { Card, CardContent } from "@/components/ui/card";
import DeliveryDate from "@/assets/images/healthy-food.png";

export default function HowItWorksCardFour() {
  return (
    <div className="flex items-center ">
      <div>
        <Card className="py-32 px-12 w-full bg-card-two border-none rounded-none">
          <CardContent className="p-0 m-0 flex flex-col items-center text-center ">
            <div>
              <div className="flex flex-col gap-12">
                <img
                  src={DeliveryDate}
                  alt="Delivery Date"
                  className="w-full h-40 object-contain"
                />
                <h2 className="font-display text-[12.5px] font-bold">
                  Enjoy Fresh, Healthy Meals
                </h2>
              </div>
              <p className="font-body text-[11px] text-black-secondary font-medium max-w-xs">
                Your meals arrive fresh and ready to eat, so you can enjoy
                healthy eating without the hassle.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
