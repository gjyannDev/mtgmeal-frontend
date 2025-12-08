import { Card, CardContent } from "@/components/ui/card";
import CardThree from "@/assets/images/cardThree.png";

export default function ChooseUsCardsThree() {
  return (
    <div className="pt-48 flex max-w-2xl gap-32 items-center xl:max-w-3xl">
      <div>
        <Card className="py-56 px-104 items-center bg-card-one border-none shadow-md">
          <CardContent className="p-0 m-0">
            <img
              src={CardThree}
              alt="CardThree"
              className="w-full lg:w-[940px] xl:w-[520px] object-contain"
            />
          </CardContent>
        </Card>
      </div>
      <div className="flex flex-col gap-4">
        <h2 className="font-display text-2xl">Simple and Secure Ordering</h2>
        <p className="font-body text-lg max-w-3xl text-black-secondary">
          Ordering is quick, easy, and secure. Plus, with automated updates and
          reminders, you’ll always stay on track with your plan.
        </p>
      </div>
    </div>
  );
}
