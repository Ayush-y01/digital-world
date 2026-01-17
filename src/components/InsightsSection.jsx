import React from "react";

export default function InsightsSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 space-y-20">
      {/* Insights Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Left Black Card */}
        <div className=" text-black rounded-2xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Why Us ?</h2>
          <h3 className="text-lg md:text-xl font-semibold mb-4">
            Every great achievement has humble beginnings
          </h3>
          <p className="text-gray-700 text-sm leading-relaxed mb-4">
            Digital World began its journey on 28 October 2004 with a single electronics store in Surat. Built on trust, quality,
            and customer-focused service, the brand has grown steadily over the years and now operates four branches across the state.
            With 10,000+ happy customers and a strong reputation earned through years of commitment, 
            Digital World offers a complete range of electronics across all product categories, providing reliable solutions 
            and a seamless shopping experience to every customer.
          </p>
          {/* <p className="text-gray-700 text-sm leading-relaxed mb-4">
            One can shop from a wide range of 500+ electronic products across
            15+ primary categories in a world-class ambience.
          </p>
          <p className="text-gray-700 text-sm leading-relaxed">
            This commitment has been the driving force behind <span className="font-extrabold ">Digital World’</span>           
            expanding presence in Gujarat & North Gujarat.
          </p> */}
        </div>

        {/* Right Text Content */}
        <div className="text-gray-800 text-sm leading-relaxed space-y-4 pt-15">
          {/* <p>
            Today, after more than three decades of successful operations, <span className="font-extrabold ">Digital World</span>  
            has become a trusted name synonymous with quality electronic
            goods. We have grown from one showroom into a chain of showrooms
            across the Gujarat region in prominent locations of Surat, Vapi, Vyara,
             Vadodara, and Ahmedabad, as well as in Bardoli.
            catering to customers of all budgets and preferences.
          </p> */}
           <div className="relative">
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img
              src="./src/assets/Map/Surat.svg"
              alt="Our Story"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
          {/* <p>
            <span className="font-extrabold ">Digital World</span>has always been firm believer in servicing customer
            needs and providing efficient post-sales services. Our
            customer-focused policies, combined with an intuitive understanding
            of emerging markets, have led <span className="font-extrabold ">Digital World</span>   from strength to strength.
            Thanks to a close relationship with well-known and established
            brands, <span className="font-extrabold ">Digital World</span>   has been able to offer prompt and reliable
            after-sales services to all its customers.
          </p> */}
        </div>
      </div>

    </section>
  );
}
