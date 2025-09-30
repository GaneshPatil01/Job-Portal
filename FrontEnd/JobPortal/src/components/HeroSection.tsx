import { Avatar, TextInput } from "@mantine/core"
import { IconSearch } from "@tabler/icons-react"


function HeroSection() {
  return (
    <div className=" flex items-center px-15">
        {/* left part */}
        <div className="flex flex-col w-[40%] gap-5">

            <div className="text-7xl font-bold leading-tight text-mine-shaft-100">Find your <span className="text-bright-sun-400">Dream </span> 
            <span className="text-bright-sun-400">Job</span> with Us</div>
            <div className="text-lg text-mine-shaft-200">Good Life begins with a good company. Start explore thousands of jobs in one place</div>
            
            <div className="flex items-center gap-3 mt-5">
             
             <TextInput
             className="bg-mine-shaft-900 rounded-lg p-1 px-2 text-mine-shaft-100 [&_input]:!text-mine-shaft-100"
             variant="unstyled"
             radius="xs"
             label="Job Title"
             placeholder="Software Engineer"
             />

            <TextInput
            className="bg-mine-shaft-900 rounded-lg p-1 px-2 text-mine-shaft-100 [&_input]:!text-mine-shaft-100"
            variant="unstyled"
            radius="xs"
            label="Job Type"
            placeholder="Full Time"
           />

        <div className="flex items-center justify-center h-full w-15 bg-bright-sun-400 p-1 hover:bg-amber-500 cursor-pointer text-mine-shaft-100 rounded-lg">
            <IconSearch className="w-[85%] h-[85%]"/>
         </div>


        </div>
         
        

        </div>

        {/* right part */}
        <div className="w-[60%] flex justify-center items-center">
            <div className=" w-[40rem] relative">
                <img src="Boy.png" alt="boy image"/>
                <div className="absolute w-fit -right-10 top-[50%]  border-bright-sun-300 backdrop-blur-md border rounded-lg p-2">
                    <div className="mb-2 text-sm  text-center text-mine-shaft-100 ">10k+ got jobs</div>

                    <Avatar.Group>
                        <Avatar src="avatar.png" />
                        <Avatar src="avatar1.png" />
                        <Avatar src="avatar2.png" />
                        <Avatar>+9k</Avatar>
                    </Avatar.Group>
                </div>



                 <div className="absolute w-fit -left-2 top-[28%]  border-bright-sun-300 backdrop-blur-md border rounded-lg p-2 flex flex-col gap-2 items-center">



                <div className="flex gap-2 items-center p-1 ">
                    <div className="w-11 h-11 p-1 bg-mine-shaft-900 rounded-lg">
                        <img src="Icons/Google.png" alt="google image" />
                    </div>
                    <div className="text-mine-shaft-100 text-sm">
                        <div className="text-mine-shaft-100 font-semibold">Software Engineer</div>
                        <div className="text-xs">New York</div>
                    </div>

                </div>
                <div className="flex gap-2 text-mine-shaft-200 text-xs">
                    <span>1 day ago</span>
                    <span>120 Applicants</span>
                </div> 



            </div>
             

            </div>


           



        </div>


    </div>
  )
}

export default HeroSection