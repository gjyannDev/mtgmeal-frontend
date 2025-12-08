import { Card, CardContent } from "@/components/ui/card";
import CardTwo from "@/assets/images/cardTwo.png";

export default function ChooseUsCardsTwo() {
  return (
    <div className="flex max-w-2xl gap-32 items-center flex-row-reverse xl:max-w-3xl">
      <div>
        <Card className="py-56 px-104 items-center bg-card-one border-none shadow-md">
          <CardContent className="p-0 m-0">
            <img
              src={CardTwo}
              alt="cardTwo"
              className="w-full lg:w-[940px] xl:w-[520px] object-contain"
            />
          </CardContent>
        </Card>
      </div>
      <div className="flex flex-col gap-4">
        <h2 className="font-display text-2xl">Reliable Delivery, Every Time</h2>
        <p className="font-body text-lg max-w-3xl text-black-secondary">
          We make sure your meals arrive fresh and on time, so you never have to
          worry about missing a meal or a workout.
        </p>
      </div>
    </div>
  );
}
