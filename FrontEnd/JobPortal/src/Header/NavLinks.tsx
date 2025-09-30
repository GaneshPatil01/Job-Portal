import { NavLink } from "react-router-dom"

function NavLinks() {

    const links = [
        {name : "Find Jobs" , url : "find-jobs"},
        {name : "Find Talent" , url : "find-talent"},
        {name : "Upload Job" , url : "upload-job"},
        {name : "About us" , url : "about"}
    ]



  return (
     <div className="h-full flex  gap-5 text-mine-shaft-300 items-center ">
            {
                links.map( (link,index) =>(
                    <div className="h-full flex items-center">
                    <NavLink
                    className={({isActive}) =>(`h-20 flex items-center ${isActive ? "text-bright-sun-300 border-t-[3px]" : "text-mine-shaft-300"}`)}
                     key={index} 
                    to={link.url}>{link.name}
                    </NavLink>
                    </div>
                ))
            }   
    </div>
  )
}

export default NavLinks