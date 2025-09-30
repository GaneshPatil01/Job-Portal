import Marquee from "react-fast-marquee"
import { companies } from "../Data/Data"



function Companies() {
  return (
    <div className="mt-20 pb-5 ">
        <div className="text-mine-shaft-100 mb-10 text-center text-4xl font-semibold">Trusted by <span className="text-bright-sun-300">1000+</span> Companies</div>

        <Marquee pauseOnHover={true}>
           {
              companies.map( (company , index) => (
                <div key={index} className="mx-8 px-5 py-1 hover:bg-mine-shaft-900 cursor-pointer rounded-xl" >
                    <img className="h-14" src={`/Companies/${company}.png`} alt={company}/>
                </div>
              ))
           }
        </Marquee>
    
    </div>
    
  )
}

export default Companies