import HeroSection from "../components/HeroSection"
import Header from "../Header/Header"
import Companies from "../LandingPage/Companies"
import JobCategory from "../LandingPage/JobCategory"
import Working from "../LandingPage/Working"


function HomePage() {
  return (
    <div className="min-h-[100vh] bg-mine-shaft-950">
      <Header />
      <HeroSection />
      <Companies />
      <JobCategory />
      <Working />
    </div>
  )
}

export default HomePage