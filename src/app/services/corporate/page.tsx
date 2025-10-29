import ServiceLayout from '../ServiceLayout';
import Image from 'next/image';

export default function CorporateService() {
  return (
    <ServiceLayout
      title="Professional Events with a Creative Touch"
      subtitle="Making Business Events Memorable"
      image="/images/event2.jpg"
      description="Whether it's a product launch, annual meet, or award night, MJ Decor delivers top-notch planning and décor for every corporate occasion. We blend professionalism with creativity to leave a lasting impression on your guests and clients."
      highlights={[
        "Product launches & brand events",
        "Corporate parties & annual meets",
        "Stage & backdrop design",
        "Audio-visual setup",
        "Theme décor & seating arrangements"
      ]}
      ctaText="Book Your Corporate Event"
    >
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-navy mb-6">Our Corporate Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative h-64 rounded-lg overflow-hidden">
            <Image
              src="/images/event1.jpg"
              alt="Corporate Event 1"
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="relative h-64 rounded-lg overflow-hidden">
            <Image
              src="/images/event2.jpg"
              alt="Corporate Event 2"
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </div>
    </ServiceLayout>
  );
}
