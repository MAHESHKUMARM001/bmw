import React from 'react'
import Slider from 'react-slick'
import TestimonialCard from './TestimonialCard'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

export default function TestimonialsSlider() {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ]
  }

  const items = [
    { name: 'Rajesh Menon', country: 'India', quote: 'Driving the BMW i8 is a statement — not just a ride.', image: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { name: 'Sofia Müller', country: 'Germany', quote: 'Precision and power meet elegance in every mile.', image: 'https://randomuser.me/api/portraits/women/65.jpg' },
    { name: 'Liam O\'Connor', country: 'Ireland', quote: 'The M4 feels alive under the pedal.', image: 'https://randomuser.me/api/portraits/men/45.jpg' },
  ]

  return (
    <div className="mt-8">
      <Slider {...settings}>
        {items.map((t) => (
          <div key={t.name} className="px-2">
            <TestimonialCard {...t} />
          </div>
        ))}
      </Slider>
    </div>
  )
}
