import React, { useState } from "react";
import { Data } from "../assets/asset_avail";
import ReactPlayer from "react-player";

const AvailableHouses = () => {
  const [showVideo, setShowVideo] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);

  const openVideo = (url) => {
    setActiveVideo(url);
    setShowVideo(true);
  };

  const closeVideo = () => {
    setActiveVideo(null);
    setShowVideo(false);
  };

  return (
    <div className="container lg:gap-4 lg:w-8/9 lg:mx-auto">
      <h1 className="text-3xl font-bold text-center my-8">
        Available Houses for Rentage
      </h1>

      <div className="lg:flex flex-wrap mx-auto lg:gap-6">
        {Data.map((property) => (
          <div
            className="flex flex-col items-center rounded-2xl mx-auto border mb-3 w-5/6 lg:w-1/3 shadow-md"
            key={property.id}
          >
            
            <img
              className="w-full h-60 object-cover rounded-t-2xl"
              src={property.images[0]}
              alt={property.title}
            />

            
            <div className="p-4 text-center">
              <h2 className="text-lg font-semibold">{property.title}</h2>
              <p className="text-gray-600">
                {property.location}

                {property.price}
              </p>

              {/* Watch Tour Button */}
              <button
                className="mt-3 px-4 py-2 bg-cyan-700 text-white rounded-lg hover:bg-cyan-900"
                onClick={() => openVideo(property.video)}
              >
                Watch Tour
              </button>
            </div>
          </div>
        ))}
      </div>

     
      {showVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-4 max-w-3xl w-full relative">
            {/* Close Button */}
            <button
              className="absolute top-2 right-2 text-gray-700 text-lg"
              onClick={closeVideo}
            >
              ✕
            </button>

            
            <video
              className="w-700px"
              src={activeVideo}
              controls
              autoPlay
              width="300px"
              height="200px"
              style={{ borderRadius: "1rem", background: "#000" }}
            >
              Sorry, your browser doesn't support embedded videos.
            </video>
          </div>
        </div>
      )}
    </div>
  );
};

export default AvailableHouses;

// <div>
//   <h1 className='text-2xl font-bold text-center mb-3  ' >Available <span className='underline underline-offset-4' >Houses</span> </h1>
//     <div className='block  md:grid md:grid-cols-2 lg:flex border-b-transparent m-2 ' >
//       {Data.map((data, i) => (
//           <div className=' text-center ' key={i} >
//               <div key={data.id} className=' ' >
//                 <div className='font-bold text-xl text-white  ' >
//                   {/* <img className='' src="" alt='pictures' /> */}
//                   <p> {data.description} </p>
//                   <div> {data.State} </div>
//                   <p> {data.PriceRange} </p>
//                 </div>
//                 <div className={` ${data.negotiable ? ' text-green-400  ' : 'text-gray-200 text-shadow-gray-300 ' } `} >
//                     negotiable
//                 </div>
//                 {/* <div className='m-3  ' >
//                   <video className='rounded-xl border-0  ' width={1000} height={100} src={data.video}></video>
//                 </div> */}
//               </div>
//           </div>
//       ) )}
//     </div>
// </div>
