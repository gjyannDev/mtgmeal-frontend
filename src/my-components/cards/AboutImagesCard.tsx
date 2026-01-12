import { Card, CardContent } from "@/components/ui/card";
import ImageOne from "@/assets/images/imageOne.jpg";
import ImageTwo from "@/assets/images/imageTwo.jpg";
import ImageThree from "@/assets/images/imageThree.jpg";
import ImageFour from "@/assets/images/imageFour.jpg";
import ImageFive from "@/assets/images/imageFive.jpg";
import ImageSix from "@/assets/images/imageSix.jpg";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const images = [
  {
    id: 1,
    src: ImageOne,
    alt: "Image 1",
    sizeClass: "w-[170px] sm:w-[165px] md:w-[200px] lg:w-[220px] xl:w-[240px]",
  },
  {
    id: 2,
    src: ImageTwo,
    alt: "Image 2",
    sizeClass: "w-[130px] sm:w-[150px] md:w-[170px] lg:w-[190px] xl:w-[210px]",
  },
  {
    id: 3,
    src: ImageThree,
    alt: "Image 3",
    sizeClass: "w-[150px] sm:w-[200px] md:w-[240px] lg:w-[280px] xl:w-[320px]",
  },
  {
    id: 4,
    src: ImageFour,
    alt: "Image 4",
    sizeClass: "w-[130px] sm:w-[160px] md:w-[180px] lg:w-[200px] xl:w-[230px]",
  },
  {
    id: 5,
    src: ImageFive,
    alt: "Image 5",
    sizeClass: "w-[170px] sm:w-[240px] md:w-[280px] lg:w-[320px] xl:w-[360px]",
  },
  {
    id: 6,
    src: ImageSix,
    alt: "Image 6",
    sizeClass: "w-[130px] sm:w-[170px] md:w-[190px] lg:w-[210px] xl:w-[230px]",
  },
];

const verticalOffsets: Record<number, string> = {
  2: "translate-y-28",
  3: "translate-y-12",
  4: "translate-y-28",
  6: "translate-y-28",
};

export default function Component() {
  return (
    <Carousel opts={{ align: "start" }} className="w-full max-w-5xl">
      <CarouselContent>
        {images.map((item) => (
          <CarouselItem
            key={item.id}
            className={`mr-12 shrink-0 transition-transform duration-300 ${
              verticalOffsets[item.id] || ""
            }`}
            style={{ flex: "0 0 auto" }}
          >
            <Card className="border-none">
              <CardContent className="p-0">
                <div
                  className={`${item.sizeClass} aspect-3/4 overflow-hidden rounded-2xl`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="-bottom-48 left-1/2 -translate-x-12 translate-y-148">
        <CarouselPrevious size="icon-sm" className="-mr-4" />
        <CarouselNext size="icon-sm" className="mr-12" />
      </div>
    </Carousel>
  );
}
