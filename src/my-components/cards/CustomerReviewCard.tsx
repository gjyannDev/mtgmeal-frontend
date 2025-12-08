import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import AvatarOne from "@/assets/images/avatar-one.png";
import AvatarTwo from "@/assets/images/avatar-two.png";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function CustomerReviewCard() {
  const reviews = [
    {
      id: 1,
      description: "Thank you sa sakit ng ulo, Ghian.",
      name: "Des",
      avatarIcon: "",
    },
    {
      id: 2,
      description:
        "Kudos on getting the perfect grill each time. Can't wait to try more of your food. Masarap din pala last week may mga Asian/Japanese/korean dishes. Sana makatry din over my subscription the next 5 weeks thanks!",
      name: "Mark Ghian Francis",
      avatarIcon: AvatarOne,
    },
    {
      id: 3,
      description:
        "Tried the chicken with coconot sauce! Super good! Looking forward to trying the other meals.",
      name: "Angela Alonte",
      avatarIcon: AvatarTwo,
    },
  ];

  return (
    <div className="pt-124 xl:pt-104">
      <Card className="py-40 px-48 bg-background-rev border-none rounded-none">
        <CardContent>
          <Carousel className="w-full">
            <CarouselContent className="-ml-1 gap-[268px] xl:gap-232">
              {reviews.map((value) => (
                <CarouselItem
                  key={value.id}
                  className="pl-1 md:basis-1/2 lg:basis-1/3"
                >
                  <div className="flex gap-32 items-start">
                    <Avatar className="size-220">
                      <AvatarImage src={value.avatarIcon} />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>

                    <div className="flex-col grid grid-rows-[12rem_auto]">
                      <p className="font-body text-base w-2xs text-black-secondary">
                        {value.description}
                      </p>
                      <h2 className="font-display text-lg">
                        {value.name}
                      </h2>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </CardContent>
      </Card>
    </div>
  );
}
