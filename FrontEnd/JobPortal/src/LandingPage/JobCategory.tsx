import { Carousel } from "@mantine/carousel"
import { jobCategory } from "../Data/Data"
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react"


function JobCategory() {
  return (
     <div className="mt-20 pb-5 ">
        <div className="text-mine-shaft-100 mb-3 text-center text-4xl font-semibold">Browse <span className="text-bright-sun-300">Jobs</span> Category</div>
        <div className="text-2xl text-center mb-10 text-mine-shaft-300 w-1/2 m-auto">Explore diverse job opportunities tailored to your skills. Start your carrer journey today!</div>
      <Carousel 
      slideSize="20%"
      slideGap="md"
      emblaOptions={{ loop: true }}
      className="
            focus-visible:[&_button]:!outline-none 
            [&_button]:!bg-bright-sun-400
            hover:[&_button]:!opacity-75
            [&_button]:!opacity-0
            
         "
      nextControlIcon={<IconArrowRight className="h-8 w-8 "/>}
      previousControlIcon={<IconArrowLeft className="h-8 w-8"/>}
       
      >
         {
            jobCategory.map( (category , index) => 
            (
               <Carousel.Slide>

                  <div  key={index} className="flex flex-col items-center w-62 gap-2 px-5 py-5 border-1 border-bright-sun-300 rounded-xl 
                                 hover:cursor-pointer
                                 hover:shadow-[0px_0px_5px_2px_black] !shadow-bright-sun-300
                                 transition duration-300 ease-in-out
                                 ">
                        <div className="p-2 bg-bright-sun-300 rounded-full">
                           <img className="h-8 w-8" src={`/Category/${category.name}.png`} alt={category.name}/>
                        </div>
                        <div className="text-mine-shaft-100 text-lg font-semibold">{category.name}</div>   
                        <div className="text-md text-center text-mine-shaft-200 ">{category.desc}</div>
                        <div className="text-bright-sun-300 text-xl">{category.jobs} new job posted</div>
                  </div>

               </Carousel.Slide>
            ))
         }
    </Carousel>
    </div>  
  )
}

export default JobCategory