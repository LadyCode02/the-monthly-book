import { testimonials } from "../constants";

const Testimonials = () => {
  return (
    <div
      id="testimonials"
      className="mt-20 tracking-wide px-6 max-w-7xl mx-auto"
    >
      <div className="text-center">
        <span className="bg-neutral-900 text-[#ffbd46] rounded-full h-6 text-sm font-medium px-2 py-1 uppercase">
          testimonios
        </span>
        <h2 className='text-3xl sm:text-5xl lg"text-6xl text-center my-10'>
          Que dicen nuestros {" "}
          <span className="bg-linear-to-r from-[#d52a80] to-[#ffbd46] text-transparent bg-clip-text">
            lectores?
          </span>
        </h2>
      </div>
      <div className="flex flex-wrap justify-center">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="flex w-full sm:w-1/2 lg:w-1/3 px-4 py-2">
            <div className="bg-neutral rounded-md p-6 text-md border border-neutral-800 font-light text-neutral-400 flex flex-col">
              <p className="grow">{testimonial.text}</p>
              <div className="flex mt-8 items-start">
                <img
                  className="w-12 h-12 mr-6 rounded-full border border-neutral-300 object-cover"
                  src={testimonial.image}
                  alt={testimonial.user}
                />
                <div>
                  <h6 className="font-medium">{testimonial.user}</h6>
                  <span className="text-sm font-normal italic text-neutral-600">
                    {testimonial.company}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
