import Image from "next/image";

export default function landingPage() {
  return (
    <section className="w-full bg-[#0F2E2C] py-6 border-b border-[#134E4A]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Digital Telangana Logo */}
        <div className="flex items-center gap-4">
          <Image
            src="/digital-telangana.png"
            alt="Digital Telangana"
            width={90}
            height={90}
            className="object-contain"
          />
        </div>

        {/* CM */}
        <a
          href="https://en.wikipedia.org/wiki/Revanth_Reddy"
          target="_blank"
          className="flex flex-col items-center group"
        >
          <Image
            src="/cm.png"
            alt="Hon'ble Chief Minister"
            width={100}
            height={100}
            className="rounded-full border-4 border-[#00D4AA] group-hover:scale-105 transition duration-300"
          />
          <p className="text-sm text-gray-200 mt-2 text-center">
             Chief Minister <br />
            Sri A. Revanth Reddy
          </p>
        </a>

        {/* IT Minister */}
        <a
          href="https://en.wikipedia.org/wiki/D._Sridhar_Babu"
          target="_blank"
          className="flex flex-col items-center group"
        >
          <Image
            src="/it-minister.png"
            alt="Hon'ble IT Minister"
            width={100}
            height={100}
            className="rounded-full border-4 border-[#2563EB] group-hover:scale-105 transition duration-300"
          />
          <p className="text-sm text-gray-200 mt-2 text-center">
            Minister for IT <br />
            Sri D. Sridhar Babu
          </p>
        </a>

        {/* Telangana Rising Logo */}
        <Image
          src="/telangana-rising.png"
          alt="Telangana Rising 2047"
          width={90}
          height={90}
          className="object-contain"
        />
      </div>
    </section>
  );
}


