import { HomeHeader } from "@/components/home/home-header";
import { BannerCarousel } from "@/components/home/banner-carousel";
import { QuickCategories } from "@/components/home/quick-categories";
import { InfoStrip } from "@/components/home/info-strip";
import { MallMap } from "@/components/home/mall-map";
import { FloorsList } from "@/components/home/floors-list";
import { EventsPreview } from "@/components/home/events-preview";
import { SectionHeader } from "@/components/common/section-header";
import { mallConfig } from "@/data/mall";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-6 px-4 pb-6">
      <HomeHeader />
      <BannerCarousel />

      <section>
        <SectionHeader title="Категорії" href="/stores" />
        <QuickCategories />
      </section>

      <section>
        <SectionHeader title="Актуальні події" href="/promotions" />
        <EventsPreview />
      </section>

      <section>
        <SectionHeader title="Інформація" />
        <InfoStrip />
      </section>

      <section>
        <SectionHeader title="Як дістатися" />
        <MallMap />
      </section>

      <section>
        <SectionHeader title={`Поверхи (${mallConfig.floors.length})`} />
        <FloorsList />
      </section>
    </div>
  );
}
