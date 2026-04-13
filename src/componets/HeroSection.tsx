import video1 from "../assets/video01.mp4";
import video2 from "../assets/video02.mp4";

const HeroSection = () => {
  return (
    <div
      id="home"
      className="flex flex-col items-center mt-6 lg:mt-20 px-6 max-w-7xl mx-auto"
    >
      <h1 className="mt-6 text-4xl sm:text-5xl lg:text-7xl text-center tracking-wide">
        Una joya literaria
        <span className="bg-linear-to-r from-[#d52a80] to-[#ffbd46] text-transparent bg-clip-text">
          {" "}
          en tu puerta cada mes.
        </span>
      </h1>
      <p className="mt-10 text-lg text-center text-neutral-500 max-w-2xl">
        Únete a lectores apasionados que transforman cada página en una
        conversación inolvidable y sumérgete en un universo de palabras
        diseñadas para inspirar tu curiosidad.
      </p>

      <div className="flex justify-center my-10">
        <a
          href="#"
          className="bg-linear-to-r text-white font-semibold from-[#d52a80] to-[#ffbd46] py-3 px-4 mx-3 rounded-md text-center  "
        >
          Unirme al club
        </a>
        <a
          href="#"
          className="py-3 px-4 mx-3  text-neutral-500 rounded-md border border-neutral-400 flex items-center justify-center text-center"
        >
          Ver selección del mes
        </a>
      </div>

      <div className="flex flex-wrap md:flex-nowrap lg:flex-nowrap mt-5 justify-center px-4">
        <video
          autoPlay
          loop
          muted
          className="rounded-lg sm:w-68 md:w-1/2 lg:w-1/2 aspect-square object-cover border border-[#d52a80] shadow-orange-400 mx-2 my-4"
        >
          <source src={video1} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <video
          autoPlay
          loop
          muted
          className="rounded-lg sm:w-68 md:w-1/2 lg:w-1/2 aspect-square object-cover border border-[#d52a80] shadow-orange-400 mx-2 my-4"
        >
          <source src={video2} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </div>
  );
};

export default HeroSection;
