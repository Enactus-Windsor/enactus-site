import Image, { StaticImageData } from "next/image";

interface OurSupportersProps {
  supporters: { name: string; logo: StaticImageData }[];
}

export default function OurSupporters({ supporters }: OurSupportersProps) {
  return (
    <div className="mt-8">
      <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-10 pb-10">
        {supporters.map(({ name, logo }) => (
          <div key={name} className="w-48 flex items-center justify-center">
            <Image
              src={logo}
              alt={name}
              sizes="192px"
              className="w-48 h-auto object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
