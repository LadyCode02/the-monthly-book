import { CheckCircle2 } from "lucide-react";
import { checklistItems } from "../constants";
import codeImg from "../assets/libro2.jpg";

const Workflow = () => {
  return (
    <div id="workflow" className="mt-10 px-6 max-w-7xl mx-auto">
      <div className="text-center">
        <span className="bg-neutral-900 text-[#ffbd46] rounded-full h-6 text-sm font-medium px-2 py-1 uppercase">
          Tu Experiencia Mensual
        </span>

      <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center mt-6 tracking-wide">
        El Camino del{" "}
        <span className="bg-linear-to-r from-[#d52a80] to-[#ffbd46] text-transparent bg-clip-text">
          Lector
        </span>
      </h2>
      </div>
      <div className="flex flex-wrap justify-center items-center">
        <div className="p-2 w-full lg:w-1/2">
          <img src={codeImg} alt="" className="object-cover rounded-2xl" />
        </div>
        <div className="pt-12 w-full lg:w-1/2">
          {checklistItems.map((item, index) => (
            <div key={index} className="flex mb-6">
              <div className="text-[#ffbd46] mx-6 bg-neutral-900 h-10 w-10 p-2 justify-center items-center rounded-full">
                <CheckCircle2 />
              </div>
              <div>
                <h5 className="mt-1 mb-2 text-xl">{item.title}</h5>
                <p className="text-md text-neutral-500">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Workflow;
