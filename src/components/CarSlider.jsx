import React from 'react'
import Slider from 'react-slick'
import { motion } from 'framer-motion'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const slides = [
  { img: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1e?q=80&w=1600&auto=format&fit=crop', title: 'BMW i8', subtitle: 'The Future of Performance.' },
  { img: 'https://images.unsplash.com/photo-1617814077454-9f5c52498370?q=80&w=1600&auto=format&fit=crop', title: 'BMW M4', subtitle: 'Born to Dominate.' },
  { img: 'https://images.unsplash.com/photo-1675253209897-7b5e3bc0df95?q=80&w=1600&auto=format&fit=crop', title: 'BMW X7', subtitle: 'Luxury Meets Strength.' },
  { img: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=1600&auto=format&fit=crop', title: 'BMW 7 Series', subtitle: 'Elegance in Motion.' }
]

export default function CarSlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    fade: true,
    arrows: false,
    pauseOnHover: false
  }

  return (
    <div className="container py-12">
      <Slider {...settings}>
        {slides.map((s, i) => (
          <div key={i}>
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative h-[56vh] md:h-[64vh] rounded-xl overflow-hidden"
            >
              <img src={s.img} alt={s.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl md:text-3xl font-semibold">{s.title}</h3>
                <p className="text-white/80">{s.subtitle}</p>
              </div>
            </motion.div>
          </div>
        ))}
      </Slider>
    </div>
  )
}
