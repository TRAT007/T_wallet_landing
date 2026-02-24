// app/page.tsx
import GovBanner from "@/src/components/Hero";
import Hero from "@/src/components/GovBanner";

export default function Page() {
  return (
    <main>
      <GovBanner />
      <Hero />
    </main>
  );
}
