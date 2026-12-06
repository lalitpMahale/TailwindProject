import React from 'react'

import WomenRed from '../assets/WomenRed.png';
import WomenBlue from '../assets/WomenBlue.png';
import WomenGoggles from '../assets/WomenGoggles.png';
import WomenTshirts from '../assets/WomenTshirts.png'


const ProductsData = [
    {
        id:1,
        img: WomenRed,
        title:"Women Ethinc",
        rating:5.0,
        color:"Red",

    },
    {
        id:2,
        img: WomenBlue,
        title:"Women Western",
        rating:5.0,
        color:"NavykBlue",

    },
    {
        id:3,
        img: WomenGoggles,
        title:"Women Goggles",
        rating:5.0,
        color:"Brown",

    },
    {
        id:4,
        img: WomenTshirts,
        title:"Women T-Shirts",
        rating:5.0,
        color:"Brown",

    }
]




function Products() {
  return (
    <div className="mt-14 mb-12">


        <div className="container">
 {/* Heder Section  */}
<div className="text-center   mb-10  max-w-[600px] mx-auto">

    <p className="text-sm text-primary">Top Selling Products for you </p>
    <h1 className="text-3xl font-bold">Products</h1>
    <p className="text-xs text-gray-400">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit ipsum sequi sed itaque et aspernatur incidunt. </p>
</div>
        </div>
     
      {/* Body section  */}

    <div>
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 place-item-center gap-5">
            {/* Card section */}
            {
                ProductsData.map((item)=>(
                    <div key={item.id}>
                        <img src={item.img}
                        className="h-[220px]  w-[150px] boject-cover rounded-md"></img>

                        <div >
                            <h1 className="font-semibold">{item.title}</h1>
                            <p className="text-sm text-gray-400">{item.color}</p>
                            </div>
                    </div>
                ))
            }

        </div>
    </div>

    </div>
  )
}

export default Products
