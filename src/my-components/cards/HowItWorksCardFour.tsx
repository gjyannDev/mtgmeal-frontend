import { Card, CardContent } from "@/components/ui/card";
import DeliveryDate from "@/assets/images/healthy-food.png";

export default function HowItWorksCardFour() {
  return (
    <div className="pt-48 flex max-w-2xl items-center ">
      <div>
        <Card className="py-64 px-32 w-3xs bg-card-two  border-none rounded-none xl:w-2xs lg:w-228">
          <CardContent className="p-0 m-0 flex flex-col items-center text-center">
            <img
              src={DeliveryDate}
              alt="Delivery Date"
              className="px-68 lg:max-w-196"
            />
            <h2 className="font-display text-xl max-w-xs mt-32 ">
              Enjoy Fresh, Healthy Meals
            </h2>
            <p className="font-body text-base max-w-216 text-black-secondary mt-16 ">
              Your meals arrive fresh and ready to eat, so you can enjoy healthy
              eating without the hassle.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
