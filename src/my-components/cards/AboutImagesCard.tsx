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
  { id: 1, src: ImageOne, alt: "Image 1", width: 165, height: 230 },
  { id: 2, src: ImageTwo, alt: "Image 2", width: 150, height: 200 },
  { id: 3, src: ImageThree, alt: "Image 3", width: 220, height: 230 },
  { id: 4, src: ImageFour, alt: "Image 4", width: 160, height: 190 },
  { id: 5, src: ImageFive, alt: "Image 5", width: 290, height: 240 },
  { id: 6, src: ImageSix, alt: "Image 6", width: 170, height: 220 },
];

const verticalOffsets: Record<number, string> = {
  2: "translate-y-16",
  4: "translate-y-20",
  6: "translate-y-12",
};

export default function Component() {
  return (
    <Carousel opts={{ align: "start" }} className="w-full max-w-5xl">
      <CarouselContent>
        {images.map((item) => (
          <CarouselItem
            key={item.id}
            className={`mr-12 basis-156 md:basis-1/2 lg:basis-1/3 transition-transform duration-300 ${
              verticalOffsets[item.id] || ""
            }`}
            style={{
              flex: "0 0 auto",
              width: item.width ? `${item.width}px` : undefined,
            }}
          >
            <Card className="border-none">
              <CardContent className="p-0 overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="rounded-2xl object-cover"
                  style={{
                    width: item.width ? `${item.width}px` : "100%",
                    height: item.height ? `${item.height}px` : undefined,
                  }}
                />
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
