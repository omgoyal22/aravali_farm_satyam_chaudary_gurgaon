'use client'
import Image from 'next/image'

export default function MomentsSection() {
  const moments = [
    {
      title: 'Birthday Celebrations',
      image: '/images/birthday.jpeg',
    },
    {
      title: 'Corporate Party',
      image: '/images/PoolLaw.jpeg',
    },
    {
      title: 'Bachelorette Party',
      image: '/images/bacheloe.jpeg',
    },
    {
      title: 'Family Friendly',
      image: '/images/family.jpg',
    },
  ]

  return (
    <section className="text-center py-20 bg-[#fafafa]">
      <h2 className="text-4xl font-serif font-semibold mb-14 text-gray-900">
        Villa Made for Every Moment
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-6 md:px-16">
        {moments.map((moment, index) => (
          <div
            key={index}
            className="group relative bg-white rounded-[22px] shadow-lg hover:shadow-2xl transition-all duration-500 ease-out border border-gray-100 overflow-hidden"
          >
            <div className="overflow-hidden rounded-t-[22px]">
              <Image
                src={moment.image}
                alt={moment.title}
                width={400}
                height={300}
                className="object-cover w-full h-[280px] rounded-t-[22px] transform group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            </div>

            <div className="py-6 px-4">
              <h3 className="text-[1.35rem] font-medium text-gray-900 font-serif tracking-wide">
                {moment.title}
              </h3>
            </div>

            {/* Soft glow hover effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-yellow-200 transition-opacity duration-500 rounded-[22px]" />
          </div>
        ))}
      </div>
    </section>
  )
}
