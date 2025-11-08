import React from 'react'
import list from '../List.jsx'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Cards from './Cards.jsx';
function Freebook() {
    const filterdDate=list.filter((data)=>data.category==="Free")
    var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };
  return (
    <>
    <div className='max-w-screen-2xl container mx-auto md:px-20 px-4 '>
        <div>
            <h1 className='font-bold p-3 text-xl'>Free Offered Courses</h1>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maiores, itaque. Autem perspiciatis, consequatur itaque illo in ex, rerum dolorum repellat recusandae harum ab aspernatur sapiente, quo explicabo modi iure expedita.</p>
    </div>
    <div><Slider {...settings}>
        {filterdDate.map((item)=><Cards item={item} key={item.id}/>)}
      </Slider></div>
      </div>
    </>
  )
}

export default Freebook