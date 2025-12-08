import { Card, CardContent } from "@/components/ui/card";
import CardFour from "@/assets/images/cardFour.png";

export default function ChooseUsCardsFour() {
  return (
    <div className="py-48 flex items-right justify-end">
      <Card className="py-36 px-32 bg-card-one border-none shadow-md ">
        <CardContent className="p-0 m-0 flex flex-col items-center text-center">
          <img src={CardFour} alt="CardFour" className="w-128"/>
          <h2 className="font-display text-2xl max-w-xs mt-24 xl:max-w-md">
            Hassle-Free and Convenient
          </h2>
          <p className="font-body text-lg max-w-sm text-black-secondary mt-16 xl:max-w-md">
            Forget about meal prep and grocery shopping. We’ve got you covered
            with delicious meals delivered straight to your door. All you have
            to do is eat!
          </p>
        </CardContent>
      </Card>
    </div>
    
  );
}
