import { Card, CardContent } from "@/components/ui/card";
import DeliveryDate from "@/assets/images/delivery-date.png";

export default function HowItWorksCardThree() {
  return (
    <div className="flex items-center ">
      <div>
        <Card className="py-[41.5px] px-12 w-full bg-card-two border-none rounded-none md:py-56 lg:py-56 lg:px-8 lg:w-228 lg:h-[364px]">
          <CardContent className="p-0 m-0 flex flex-col items-center text-center ">
            <div className="flex flex-col gap-12 md:gap-20 lg:gap-24">
              <div>
                <img
                  src={DeliveryDate}
                  alt="Delivery Date"
                  className="w-full h-40 object-contain pointer-events-none md:h-68 lg:h-76"
                />
              </div>
              <div className="flex flex-col lg:gap-8">
                <h2 className="font-display text-[12.5px] font-bold md:text-base lg:text-lg">
                  Order & Schedule
                </h2>
                <p className="font-body text-[11px] text-black-secondary font-medium max-w-xs md:text-sm md:px-24 lg:text-base">
                  Choose your meals, and schedule your deliveries. You can also
                  schedule your pick-up schedule.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
