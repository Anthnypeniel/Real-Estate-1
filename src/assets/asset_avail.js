// import { assets } from './assets'
// const HouseVideo1 = "/House-1.mp4";
// const HouseVideo2 = "/House-2.mp4";
// const HouseVideo3 = "/House-3.mp4";

// export const videoUrl = {
//   // ...existing code...
//   HouseVideo1,
//   HouseVideo2,
//   HouseVideo3,
// }

// Video paths should be referenced as strings from the public folder
import { assets } from "./assets";

// export const Data =[
//      {
//         id: 1,
//         video: HouseVideo1,
//         description: `4bedroom duplex with a room and parlor
//                       bq and security house `,
//         PriceRange: 130 + ' million naira ',
//         State: 'Enugu In Nigeria ',
//         Area: 'at Winners estate trans ekulu ',
//         negotiable: false

//     },
//     {
//         id: 2,
//         video: HouseVideo2,
//         description: '4-Bedroom Smart Luxury Bungalow Gated & Secured',
//         State: 'Enugu Nigeria',
//         Area: ' Centenary City Estate, Enugu ',
//         PriceRange: 120 + ' million naira ',
//         Negotiable: false

//     },
//     {
//         id: 3,
//         video: HouseVideo3,
//         description: '5 bedrooms duplex with a room bq',
//         State: 'Enugu Nigeria',
//         PriceRange: 200 + ' million naira ',
//         Negotiable: false,
//         LandSize: 470 +  'sqm',

//     }
// ]

export const Data = [
  {
    id: 1,
    title: "Modern Family Home",
    location: "Enugu In Nigeria at Winners estate trans ekulu ",
    price: "130,000,000 naira",
    type: "House",
    area: "2,500 sqft",
    features: [
      "Garage",
      "Swimming Pool",
      "Garden",
      " Security System",
      "gated/Fenced",
    ],
    images: [assets.Epic1],
    video: "/House-1.mp4",
    agent: {
      name: "John Doe",
      //   phone: "+1 555 123 456",
      //   email: "johndoe@email.com",
      //   profileImg: "images/agents/johndoe.jpg"
    },
    description:
      "A beautiful modern family home located in a quiet neighborhood with easy access to schools and shopping centers.",
  },
  {
    id: 2,
    title: "Luxury Apartment",
    location: "Enugu, Nigeria",
    price: "120,000,000 naira ",
    type: "Apartment",
    // bedrooms: 3,
    // bathrooms: 2,
    area: "",
    features: ["Balcony", "City View", ""],
    images: [assets.Epic4],
    video: "/House-2.mp4",
    agent: {
      name: "Jane Smith",
      //   phone: "+1 555 654 321",
      //   email: "janesmith@email.com",
      //   profileImg: "images/agents/janesmith.jpg"
    },
    description:
      "A high-rise luxury apartment with stunning views of the New York skyline.",
  },
  {
    id: 3,
    title: "Luxury Apartment",
    location: "Enugu, Nigeria",
    price: "200,000,000 naira ",
    type: "Apartment",
    // bedrooms: 3,
    // bathrooms: 2,
    area: "470 sqft",
    features: ["Balcony", "City View", "gated/fenced", "security system"],
    images: [assets.Epic5],
    video: "/House-3.mp4",
    agent: {
      name: "Fcn Tech Media",
      phone: "+1 555 654 321",
      email: "janesmith@email.com",
      profileImg: "images/agents/janesmith.jpg",
    },
    description:
      "A high-rise luxury apartment with stunning views of the New York skyline.",
  },
];
