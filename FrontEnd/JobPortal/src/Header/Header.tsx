import { Avatar, Indicator } from "@mantine/core"
import { IconAnchor, IconBell, IconSettings } from "@tabler/icons-react"
import NavLinks from "./NavLinks"

function Header() {
  return (
    <>
        <div className="w-full  bg-mine-shaft-950 h-20 p-4 text-white flex justify-between items-center">
            <div className="flex gap-2 items-center text-bright-sun-300">
                <IconAnchor className="h-10 w-10" stroke={2.25} />
                <div className=""><span className="text-3xl font-semibold">Jobverse</span></div>
            </div>


            {<NavLinks/>}


            <div className="flex gap-3 items-center">
                {/* //Notification
                //Name
                //Profile */}
               <div className="flex items-center gap-2"> 
                <div><span className="">Ganesh</span></div>
                <Avatar src="logo.jpg" alt="it's me" />
               </div>
               <div className="bg-mine-shaft-900 p-1.25 rounded-full">
                  <IconSettings stroke={1.25}/>
               </div>
               <div className="bg-mine-shaft-900 p-1.25 rounded-full">
                <Indicator color="brightSun.4" offset={6} size={9} processing>
               <IconBell stroke={1.25} />
               </Indicator>
               </div>
            </div>
        </div>
    </>
  )
}

export default Header