import Image from "next/image";
import { Illustration } from "@/components/site/Illustration";
import { artFromImage } from "@/lib/supplies";
import { img } from "@/lib/utils";

/** Product image that also handles illustrated garden-store items (image = "art:<name>"). Parent must be `relative`. */
export function ProductThumb({ image, alt, sizes }: { image: string; alt: string; sizes: string }) {
  const art = artFromImage(image);
  if (art)
    return (
      <span role="img" aria-label={alt} className="absolute inset-0 grid place-items-center bg-leaf-50">
        <Illustration name={art} className="aspect-square w-[78%]" />
      </span>
    );
  return <Image src={img(image)} alt={alt} fill sizes={sizes} className="object-cover" />;
}
