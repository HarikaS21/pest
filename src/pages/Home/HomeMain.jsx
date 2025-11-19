import CarpetCleaningProcess from "./CarpetCleaningProcess";
import CleaningVideo from "./CleaningVideo";
import Hero from "./Hero";
import Leading from "./Leading";
import Process from "./Process";
import Services from "./Services";
import Testimonials from "./Testimonials";
import WhatWeOffer from "./WhatWeOffer";
import WhyChooseUs from "./WhyChooseUs";

const HomeMain = () => {
  return (
    <div className="pt-20   ">
     <div className="max-w-7xl mx-auto">
       <Hero />
     </div>
      <div className="max-w-7xl mx-auto">
        <Leading />
      </div>
    <div >
        <WhatWeOffer/>
    </div>
      <div className="max-w-7xl mx-auto">
       <CleaningVideo/>
      </div>
        <div className="max-w-7xl mx-auto">
       <Services/>
      </div>
       <div className="max-w-7xl mx-auto">
       <WhyChooseUs/>
      </div>

       <div className="max-w-7xl mx-auto">
       <Testimonials/>
      </div>

    </div>
  );
};

export default HomeMain;