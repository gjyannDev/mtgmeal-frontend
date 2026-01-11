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
  { id: 1, src: ImageOne, alt: "Image 1" },
  { id: 2, src: ImageTwo, alt: "Image 2" },
  { id: 3, src: ImageThree, alt: "Image 3" },
  { id: 4, src: ImageFour, alt: "Image 4" },
  { id: 5, src: ImageFive, alt: "Image 5" },
  { id: 6, src: ImageSix, alt: "Image 6" },
];

export default function Component() {
  return (
    <Carousel opts={{ align: "start" }} className="w-full max-w-5xl">
      <CarouselContent>
        {images.map((item) => (
          <CarouselItem
            key={item.id}
            className="mr-12 basis-156 md:basis-1/2 lg:basis-1/3"
          >
            <Card className="border-none">
              <CardContent className="p-0 overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-216 rounded-2xl object-cover"
                />
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="-bottom-48 left-1/2 -translate-x-12 translate-y-148">
        <CarouselPrevious size="icon-sm" className="-mr-4"/>
        <CarouselNext size="icon-sm" className="mr-12"/>
      </div>
    </Carousel>
  );
}
