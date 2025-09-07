import { useEffect, useState } from "react"
import { assets, projectsData } from "../assets/assets"
import  {motion}  from "framer-motion"


const projects = () => {

    const [currentIndex, setCurrentIndex] = useState(0)
    const [cardsToShow, setCardsToShow] = useState(1)

    useEffect(() => {
        function UpdateCard() {
            if(window.innerWidth >= 1024) {
                setCardsToShow(projectsData.length)
            } else {
                setCardsToShow(1)
            }
        }
            UpdateCard()

            window.addEventListener('resize', UpdateCard)
            return () =>  window.removeEventListener('resize', UpdateCard)
        
    },[])

    function nextProj() {
        setCurrentIndex((prevIndex) => (prevIndex + 1 ) % projectsData.length ) 

    }
    function PrevProj() {
        setCurrentIndex((prevIndex) => prevIndex === 0 ? projectsData.length - 1 : prevIndex - 1 ) 


    }


  return (

    <motion.div
     initial={{opacity: 0, x:-200}}
        transition={{duration: 1}}
        whileInView={{opacity: 1, x:0}}
        viewport={{once: true}}
    className="container mx-auto py-4 pt-20 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden " id="Projects" >
        <h1 className="text-2xl font-bold mb-2 text-center sm:text-4xl" >Projects <span className="underline underline-offset-4 decoration-1 font-light under" >Completed</span></h1>
        <p className="text-center text-gray-500 mx-auto mb-8 max-w-80" >Crafting Spaces, Building Legacies - Explore our Portfolio</p>

        {/* ------- slider btn ----------- */}

        <div className="flex justify-end items-center mb-8 " >
            <button onClick={PrevProj} className="p-3 cursor-pointer bg-gray-200 mr-2" aria-label="previous-projects" >
                <img src={assets.left_arrow} alt="previous" />
            </button>
            <button onClick={nextProj} className="p-3 cursor-pointer bg-gray-200 mr-2" aria-label="Next-projects" >
                <img src={assets.right_arrow} alt="Next" />
            </button>
        </div>

        {/* slider */}

        <div className="overflow-hidden" >
            <div className="flex gap-8 transition-transform duration 500 ease-in-out" 
                style={{transform: `translateX(-${(currentIndex * 100) / cardsToShow }%)`}}
            >
                {projectsData.map((project, i) => (
                    <div className="relative flex-shrink-0 w-full sm:w-1/4 " key={i} >
                        <img loading="lazy" className="w-full h-auto mb-14" src={project.image} alt={project.title} />
                        <div className="absolute left-0 bottom-5 right-0 flex justify-center " >
                            <div className="inline-block bg-white w-3/4 px-4 py-2 shadow-md " >
                                <h2 className="text-xl font-semibold text-gray-800" >
                                    {project.title}
                                </h2>
                                <p className="text-gray flex flex-col text-sm" >{project.price} <span className="px-1" >{project.location}</span> </p>
                            </div>
                        </div>
                    </div>
                ) ) }
            </div>
        </div>

    </motion.div>
  )

}

export default projects