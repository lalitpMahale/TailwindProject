// import React from 'react';
import Image1 from '../assets/women.png';
import Image2 from '../assets/Sale.png';
import Image3 from '../assets/shopping.png';

import React, { useState , useEffect } from 'react';

const ImagesList = [
    {
        id:1,
        img: Image1,
        title:"Upto 50% off on all Men's Wear",
        description:"If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text.",
    },
    {
        id:2,
        img:Image2,
        title:"Upto 70% off on all Products Sale",
        description:"If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text."
    },
    {
        id:3,
        img:Image3,
        title:"Upto 30% off on all Sale Women wear",
        description:"If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text."
    }
]





const Hero = () => {


    const [current , setCurrent] = useState(0)



    // Nest Slide 

    const nextSlide = () =>{
        setCurrent((prev) =>
            prev === ImagesList.length  - 1 ? 0 : prev + 1 
        );
    }


    // Previous slide 

    const prevSlide = () => {
        setCurrent((prev) => 
        prev === 0 ? ImagesList.length - 1 : prev -1 
    );
    }

    // Auto Slide
    useEffect(() => {
        const interval = setInterval(nextSlide, 3000);

        return () => clearInterval(interval);
    }, []);

 
  return (
      <div className="relative overflow-hidden -z-10 min-h-[550px] sm:min-h-[650px] bg-gray-100 flex justify-center items-center">

        {/*background pattern*/}
     <div className="h-[700px] w-[700px] bg-primary/30 absolute -top-1/2  rounded-2xl right-0 rotate-45 -z-9">

     </div>
        {/*hero section*/}

        <div className="container pb-8 sm:pb-0">
           

                 {
                    ImagesList.map((data)=>(
                        <div key={data.id}>

                             {/* Previous Button */}
            <button
                onClick={prevSlide}
                className="absolute left-5 top-1/2 -translate-y-1/2 bg-white text-black px-4 py-2 rounded-full shadow-lg"
            >
                ❮
            </button>

             {/* Next Button */}
            <button
                onClick={nextSlide}
                className="absolute right-5 top-1/2 -translate-y-1/2 bg-white text-black px-4 py-2 rounded-full shadow-lg"
            >
                ❯
            </button>
                        
            
                            <div  className="grid grid-cols-1 sm:grid-cols-2">
                                {/*text contain section */}
                                <div className="flex flex-col justify-between gap-4 pt-12 sm:pt-0 text-center sm:text-left order-2 sm:order-1  relative z-10">
                                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold">{data.title}</h1>
                                <p className="text-sm">{data.description}</p>

                                <div>

                                    <button className="bg-gradient-to-r from-primary to-secondary hover:scale-105 text-white py-2 px-4 rounded-full">Order Now</button>
                                </div>
                                </div>
                                {/*Image contain section */}
                                <div className="order-1 sm:order-2">
                                    <div className="relative z-10">
                                        <img src={data.img} alt=""
                                         className="w-[300px] h-[300px]  sm:h-[450px]  sm:scale-125 object-contain mx-auto transition-all duration-700"/>
                                    </div>
                            </div>

                        </div>

                        
                    </div>
                ))
            }


         </div>

        </div>

  )
}

export default Hero

