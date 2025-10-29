import ServiceLayout from '../ServiceLayout';
import Image from 'next/image';

export default function BirthdayService() {
  return (
    <ServiceLayout
      title="Make Every Birthday Unforgettable!"
      subtitle="Celebrating Life's Special Moments"
      image="/images/event4.jpeg"
      description="At MJ Decor, we bring fun, creativity, and excitement to every birthday celebration. Whether it's a first birthday or a milestone bash, our team designs personalized themes, decorations, and entertainment to make the day truly special."
      highlights={[
        "Themed décor and styling",
        "Balloon & floral arrangements",
        "Cake table design",
        "Entertainment setup (music, games, etc.)",
        "Kids and adult party concepts"
      ]}
      ctaText="Plan Your Birthday Party"
    >
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-navy mb-6">Gallery</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative h-64 rounded-lg overflow-hidden">
            <Image
              src="/images/event4.jpeg"
              alt="Birthday Party 1"
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="relative h-64 rounded-lg overflow-hidden">
            <Image
              src="/images/event5.jpg"
              alt="Birthday Party 2"
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </div>
    </ServiceLayout>
  );
}
