import { Card, CardContent } from "@/components/ui/card";
import ImageOne from "@/assets/images/WM_CardImageOne.jpg";
import ImageTwo from "@/assets/images/WM_CardImageTwo.jpg";
import ImageThree from "@/assets/images/WM_CardImageThree.jpg";
import ImageFour from "@/assets/images/WM_CardImageFour.jpg";
import ImageFive from "@/assets/images/WM_CardImageFive.jpg";
import ImageSix from "@/assets/images/WM_CardImageSix.jpg";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const images = [
  { id: 1, src: ImageOne, alt: "Image 1" },
  { id: 2, src: ImageTwo, alt: "Image 2" },
  { id: 3, src: ImageThree, alt: "Image 3" },
  { id: 4, src: ImageFour, alt: "Image 4" },
  { id: 5, src: ImageFive, alt: "Image 5" },
  { id: 6, src: ImageSix, alt: "Image 6" },
];

export default function MealPlanImageCard() {
  return (
    <Carousel
      opts={{ align: "start" }}
      className="w-full md:max-w-sm lg:max-w-lg xl:max-w-2xl"
    >
      <div className="flex flex-col-reverse">
        <CarouselContent>
          {images.map((item) => (
            <CarouselItem key={item.id} className="pl-1">
              <div className="flex flex-col gap-4 items-center justify-between text-center md:py-32">
                <Card className="border-none w-full shadow-none">
                  <CardContent className="p-0 flex justify-center">
                    <div className="mt-64 w-full md:w-[380px] lg:w-[496px] lg:mt-112 xl:w-[680px] xl:mt-140 aspect-3/4 overflow-hidden">
                      <img
                        src={item.src}
                        alt={item.alt}
                        className="w-full h-auto object-contain pointer-events-none"
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="-bottom-48 left-1/2 -translate-x-12 translate-y-148 md:translate-y-164 lg:translate-y-196 xl:translate-y-216">
          <CarouselPrevious
            size="icon-sm"
            className="-mr-4 md:mr-40 lg:mr-80 xl:mr-104"
          />
          <CarouselNext size="icon-sm" className="mr-12 md:mr-28 lg:mr-40" />
        </div>
      </div>
    </Carousel>
  );
}
