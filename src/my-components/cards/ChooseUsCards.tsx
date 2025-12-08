import { Card, CardContent } from "@/components/ui/card";
import CardOne from "@/assets/images/cardOne.png";

export default function ChooseUsCards() {
  return (
    <div className="py-48 flex max-w-2xl gap-32 items-center xl:max-w-3xl">
      <div>
        <Card className="py-56 px-104 items-center bg-card-one border-none shadow-md">
          <CardContent className="p-0 m-0">
            <img
              src={CardOne}
              alt="cardOne"
              className="w-full lg:w-[940px] xl:w-[520px] object-contain"
            />
          </CardContent>
        </Card>
      </div>
      <div className="flex flex-col gap-4">
        <h2 className="font-display text-2xl">
          Meal Plans That Fit Your Goals
        </h2>
        <p className="font-body text-lg max-w-3xl text-black-secondary">
          Whether you're looking to lose weight, build muscle, or just eat
          better, we create personalized meal plans just for you. No guessing,
          no stress.
        </p>
      </div>
    </div>
  );
}
