import ServiceLayout from '../ServiceLayout';
import Image from 'next/image';

export default function WeddingService() {
  return (
    <ServiceLayout
      title="Your Dream Wedding, Perfectly Planned"
      subtitle="From Engagement to Ever After"
      image="/images/event1.jpg"
      description="From engagement to reception, MJ Decor takes care of every detail to create a wedding that reflects your love story. As one of Pune's top wedding planners, we specialize in breathtaking décor, seamless coordination, and unforgettable experiences."
      highlights={[
        "Theme & concept design",
        "Venue décor & lighting",
        "Stage & floral arrangements",
        "Guest management",
        "Bride & groom entry setup"
      ]}
      ctaText="Start Planning Your Wedding"
    >
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-navy mb-6">Our Wedding Gallery</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative h-64 rounded-lg overflow-hidden">
            <Image
              src="/images/event1.jpg"
              alt="Wedding Decoration 1"
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="relative h-64 rounded-lg overflow-hidden">
            <Image
              src="/images/event2.jpg"
              alt="Wedding Decoration 2"
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </div>
    </ServiceLayout>
  );
}
