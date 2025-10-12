import React from 'react'
import headphone from '../../assets/hero pic/headphone.jpg';
import headphone2 from '../../assets/hero pic/headphone2.png';
import headphone3 from '../../assets/hero pic/headphone3.png';
import headphone4 from '../../assets/hero pic/headphone4.png';

const Slider = () => {
    const slides = [
      {
        title: 'BF B012',
        subtitle: 'Borofone B012',
        price: '$35',
        description: 'Borofone B012 power wireless headphones, BT 5.0, 300mAh battery for 8 hours of calls and music, support BT and AUX playback modes.',
        imageUrl: headphone,
      },
      {
        title: 'New Model 2024',
        subtitle: 'Amazing Sound',
        price: '$45',
        description: 'Experience the next level of audio fidelity with our new headphones.',
        imageUrl: headphone2,
      },
      {
        title: 'Ultra Bass',
        subtitle: 'Feel the Music',
        price: '$55',
        description: 'Our ultra bass headphones deliver deep, rich sound that you can feel.',
        imageUrl: headphone3,
      },
      {
        title: 'Pro Series',
        subtitle: 'For the Professionals',
        price: '$75',
        description: 'Designed for audio professionals, these headphones offer unparalleled clarity and comfort.',
        imageUrl: headphone4,
      },
    ];

    const [currentSlide, setCurrentSlide] = React.useState(0);

    React.useEffect(() => {
      const interval = setInterval(() => {
        setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
      }, 2000); // Change slide every 2 seconds

      return () => clearInterval(interval); // Clear interval on unmount
    }, []);

    return (
        <main className="flex items-center justify-center h-screen w-full bg-gray-900 text-white">
            <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center px-4">
                {/* Text Content */}
                <div className="text-center md:text-left relative z-10">
                    <h1 className="text-5xl font-extrabold text-amber-500 leading-tight mb-4">{slides[currentSlide].title}</h1>
                    <h2 className="text-3xl font-semibold text-gray-300 mb-2">{slides[currentSlide].subtitle}</h2>
                    <p className="mt-4 text-xl">{slides[currentSlide].price}</p>
                    <p className="mt-2 text-gray-400">{slides[currentSlide].description}</p>
                    <button className="mt-6 py-3 px-8 bg-amber-500 text-black rounded-md hover:bg-amber-600 transition duration-200 font-semibold">Add to Cart</button>
                </div>

                {/* Image */}
                <div className="flex justify-center relative">
                    <img
                        src={slides[currentSlide].imageUrl}
                        alt="Headphones"
                        className="rounded-lg shadow-xl w-full max-w-lg  inset-0 object-cover  opacity-50"
                        style={{ height: '500px' }}
                    />
                </div>
            </section>
        </main>
    );
}

export default Slider