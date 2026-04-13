import { CheckCircle2 } from "lucide-react";
import { pricingOptions } from "../constants";

const Pricing = () => {
  return (
    <div id="pricing" className="mt-20 px-6 max-w-7xl mx-auto">
      <div className="text-center">
        <span className="bg-neutral-900 text-[#ffbd46] rounded-full h-6 text-sm font-medium px-2 py-1 uppercase">
          precios
        </span>

        <h2 className="text-3xl sm:text5xl lg:text-6xl text-center my-8 tracking-wide">
          Planes
        </h2>
      </div>
      <div className="flex flex-wrap sm:flex-nowrap">
        {pricingOptions.map((option, index) => (
          <div
            key={index}
            className="w-full sm:w-1/3 md:w-1/3 lg:w-1/3 p-2  flex"
          >
            <div className="p-10 sm:p-5 md:p-5 lg:p-10 border border-neutral-700 rounded-xl flex flex-col h-full w-full">
              <div className="mb-0 min-h-[60px] md:min-h-30 sm:min-h-30 lg:min-h-23">
                <p className={`text-4xl sm:text-3xl`}>
                  {option.title}
                  {option.title === "Lector Pro" && (
                    <span className="bg-linear-to-r from-[#d52a80] to-[#ffbd46] text-transparent bg-clip-text text-xl ml-2">
                      (Más popular)
                    </span>
                  )}
                </p>
              </div>

              <div className="mb-6 min-h-5 flex items-end">
                {/* <p className="mb-8"> */}
                <span className="text-5xl mt-0 mr-2 sm:text-4xl">
                  {option.price}
                </span>
                <span className="text-neutral-400 tracking-tight ">/Mensual</span>
                {/* </p> */}
              </div>

              <ul className="grow">
                {option.features.map((feature, index) => (
                  <li key={index} className="mt-8 flex items-center">
                    <CheckCircle2 />
                    <span className="ml-2">{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className="inline-flex justify-center items-center text-center w-full h-12 mt-20 tracking-tight text-xl bg-linear-to-r hover:from-[#d52a80] hover:to-[#ffbd46] border border-[#d52a80] hover:text-white hover:border-0 rounded-lg transition duration-200"
              >
                Suscríbete
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
