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
      description:
        "Very impressed with the food quality. The grilled items were juicy and flavorful. The Asian menu last week added a nice variety too.",
      name: "Deserre Vinluan",
      avatarIcon: "",
    },
    {
      id: 2,
      description:
        "Kudos on getting the perfect grill each time. Can't wait to try more of your food. Masarap din pala last week may mga Asian/Japanese/korean dishes. Thanks for your service!",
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
    <div className="pt-124">
      <Card className="py-32 bg-background-rev border-none rounded-none lg:py-48">
        <CardContent className="">
          <Carousel className="w-full">
            <CarouselContent className="flex flex-row gap-2 lg:gap-80 lg:mx-12">
              {reviews.map((value) => (
                <CarouselItem
                  key={value.id}
                  className="pl-1 lg:mx-8 lg:basis-2/3"
                >
                  <div className="py-24 flex flex-col gap-4 items-center justify-between text-center md:py-32 lg:flex-row lg:justify-around lg:space-x-20">
                    <Avatar className="size-112 md:size-156 lg:size-256">
                      <AvatarImage src={value.avatarIcon} />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col gap-24 md:gap-8 lg:grid lg:grid-rows-[4rem_auto] lg:items-start lg:text-start">
                      <h2 className="font-display text-lg mt-12 md:mt-16 lg:row-start-2 lg:mt-88">
                        {value.name}
                      </h2>

                      <p className="font-body text-base text-black-secondary max-w-xs md:max-w-md lg:row-start-1">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div>
              <CarouselPrevious
                size="icon-sm"
                className="-mr-16 md:mr-24 lg:mr-156"
              />
              <CarouselNext
                size="icon-sm"
                className="mr-[1.5px] md:mr-12 lg:mr-100"
              />
            </div>
          </Carousel>
        </CardContent>
      </Card>
    </div>
  );
}
