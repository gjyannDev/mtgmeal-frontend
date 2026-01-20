import { Card, CardContent } from "@/components/ui/card";
import DeliveryDate from "@/assets/images/delivery-date.png";

export default function HowItWorksCardThree() {
  return (
    <div className="flex items-center ">
      <div>
        <Card className="py-[41.5px] px-12 w-full bg-card-two border-none rounded-none md:py-56">
          <CardContent className="p-0 m-0 flex flex-col items-center text-center ">
            <div>
              <div className="flex flex-col gap-12 md:gap-20">
                <img
                  src={DeliveryDate}
                  alt="Delivery Date"
                  className="w-full h-40 object-contain md:h-68"
                />
                <h2 className="font-display text-[12.5px] font-bold md:text-base">
                  Order & Schedule
                </h2>
              </div>
              <p className="font-body text-[11px] text-black-secondary font-medium max-w-xs md:text-sm md:px-24">
                Choose your meals, and schedule your deliveries. You can also
                schedule your pick-up schedule.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
