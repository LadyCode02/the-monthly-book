import { features } from "../constants";

const FeatureSection = () => {
  return (
    <div
      id="features"
      className="relative mt-10 border-b border-neutral-800 min-h-[800px] px-6 max-w-7xl mx-auto"
    >
      <div className="text-center">
        <span className="bg-neutral-900 text-[#ffbd46] rounded-full h-6 text-sm font-medium px-2 py-1 uppercase">
          Beneficios
        </span>
        <h2 className="text-4xl sm:text-5xl lg:text-7xl mt-10 lg:mt-20 tracking-wide">
          Beneficios al unirte
          <span className="bg-linear-to-r from-[#d52a80] to-[#ffbd46] text-transparent bg-clip-text">
            {" "}
            a este club
          </span>
        </h2>
      </div>

      <div className="flex flex-wrap mt-10 lg:mt-20">
        {features.map((feature, index) => (
          <div key={index} className="w-full sm:w-1/2 md:w-1/3 lg:w-1/3">
            <div className="flex">
              <div className="flex mr-6 ml-2 h-10 w-10 p-2 bg-neutral-900 text-[#ffbd46] justify-center items-center rounded-full">
                {feature.icon}
              </div>
              <div>
                <h5 className="mt-1 mb-6 text-xl">{feature.text}</h5>
                <p className="text-md p-2 mb-10 text-neutral-500">
                  {feature.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureSection;
