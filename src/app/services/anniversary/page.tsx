import ServiceLayout from '../ServiceLayout';
import Image from 'next/image';

export default function AnniversaryService() {
  return (
    <ServiceLayout
      title="Celebrate Love, Year After Year"
      subtitle="Marking Milestones with Elegance"
      image="/images/event5.jpg"
      description="Mark your special milestones with a celebration that speaks your heart. MJ Decor curates beautiful anniversary setups — from cozy private dinners to grand celebrations — filled with charm, elegance, and romance."
      highlights={[
        "Romantic theme décor",
        "Floral arrangements",
        "Custom lighting & ambiance",
        "Cake table & photo booth setup",
        "Surprise planning for couples"
      ]}
      ctaText="Celebrate Your Anniversary"
    >
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-navy mb-6">Anniversary Celebrations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative h-64 rounded-lg overflow-hidden">
            <Image
              src="/images/event5.jpg"
              alt="Anniversary Celebration 1"
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="relative h-64 rounded-lg overflow-hidden">
            <Image
              src="/images/event4.jpeg"
              alt="Anniversary Celebration 2"
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </div>
    </ServiceLayout>
  );
}
