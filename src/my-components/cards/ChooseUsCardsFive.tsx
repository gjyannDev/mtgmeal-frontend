import { Card, CardContent } from "@/components/ui/card";
import CardFive from "@/assets/images/cardFive.png";

export default function ChooseUsCardsFive() {
  return (
    <div className="pt-40 flex items-right justify-end lg:pt-40">
      <Card className="py-36 px-32 bg-card-one border-none shadow-md xl:max-w">
        <CardContent className="p-0 m-0 flex flex-col items-center text-center">
          <img src={CardFive} alt="CardFive" className="w-128 lg:w-88 xl:w-156"/>
          <h2 className="font-display text-2xl max-w-xs mt-24">
            Your Wellness Partner
          </h2>
          <p className="font-body text-lg max-w-sm text-black-secondary mt-8 xl:max-w-md">
            We're here to help you live healthier, without the hassle. We’re more than 
            just meals — we’re here to support your fitness journey every step of the way.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
