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
    sizeClass: "w-[170px] md:w-[250px] lg:w-[312px] xl:w-[356px]",
  },
  {
    id: 2,
    src: ImageTwo,
    alt: "Image 2",
    sizeClass: "w-[130px] md:w-[210px] lg:w-[272px] xl:w-[310px]",
  },
  {
    id: 3,
    src: ImageThree,
    alt: "Image 3",
    sizeClass: "w-[150px] md:w-[230px] lg:w-[308px] xl:w-[356px]",
  },
  {
    id: 4,
    src: ImageFour,
    alt: "Image 4",
    sizeClass: "w-[130px] md:w-[210px] lg:w-[280px] xl:w-[310px]",
  },
  {
    id: 5,
    src: ImageFive,
    alt: "Image 5",
    sizeClass: "w-[170px] md:w-[250px] lg:w-[316px] xl:w-[356px]",
  },
  {
    id: 6,
    src: ImageSix,
    alt: "Image 6",
    sizeClass: "w-[130px] md:w-[210px] lg:w-[288px] xl:w-[310px]",
  },
];

const verticalOffsets: Record<number, string> = {
  2: "translate-y-28",
  3: "translate-y-12 lg:translate-y-4",
  4: "translate-y-28",
  6: "translate-y-28",
};

export default function Component() {
  return (
    <Carousel
      opts={{ align: "start" }}
      className="w-full max-w-5xl lg:max-w-7xl xl:max-w-full"
    >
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
                    className="w-full h-full object-cover pointer-events-none"
                  />
                </div>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="-bottom-48 left-1/2 -translate-x-12 translate-y-148 md:translate-y-164 lg:translate-y-196 xl:translate-y-216">
        <CarouselPrevious size="icon-sm" className="-mr-4 md:mr-24 lg:mr-72" />
        <CarouselNext size="icon-sm" className="mr-12 lg:mr-40" />
      </div>
    </Carousel>
  );
}
