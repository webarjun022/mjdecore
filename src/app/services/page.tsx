import Link from 'next/link';
import Image from 'next/image';

const services = [
  {
    id: 1,
    title: 'Birthday Party',
    description: 'Celebrate life\'s milestones with style and joy!',
    image: '/images/event4.jpeg',
    slug: 'birthday'
  },
  {
    id: 2,
    title: 'Wedding',
    description: 'Turning your dream wedding into a reality.',
    image: '/images/event1.jpg',
    slug: 'wedding'
  },
  {
    id: 3,
    title: 'Corporate Event',
    description: 'Professional, elegant, and flawlessly executed.',
    image: '/images/event2.jpg',
    slug: 'corporate'
  },
  {
    id: 4,
    title: 'Anniversary',
    description: 'Because every year of love deserves a grand celebration.',
    image: '/images/event5.jpg',
    slug: 'anniversary'
  }
];

export default function Services() {
  return (
    <div className="min-h-screen bg-light-gray py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-navy mb-4">Our Services</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Creating memorable experiences for every occasion.
          </p>
          <div className="w-24 h-1 bg-gold mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <Link 
              href={`/services/${service.slug}`} 
              key={service.id}
              className="group block overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative h-64 w-full">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-end p-6 transition-all duration-300 group-hover:bg-opacity-60">
                  <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                  <p className="text-gray-200 mt-2">{service.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
