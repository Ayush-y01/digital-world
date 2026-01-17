import React from "react";

export default function LeadershipSection() {

  return(

<section className ="bg-white py-20 px-6">
  <div className="max-w-7xl mx-auto">
    {/* <!-- Section Heading --> */}
    <div className="text-center mb-14">
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 flex items-center justify-center gap-2">
        <span role="img" aria-label="leadership"><img className="h-12 w-12 mt-3" src="./src/assets/Leader/Leader.svg" alt="" /></span>
        Our Leader's
      </h2>
    </div>

    {/* <!-- Cards --> */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
      {/* <!-- Card 1 --> */}
      <div className="flex flex-col justify-between bg-gray-50 rounded-2xl shadow-sm p-10 text-center hover:shadow-md transition-all">
        {/* <!-- Top Section --> */}
        <div>
          <img
            src="./src/assets/Leader/kamalsir.jpeg"
            alt="Mr. Kamal Agarwal"
            className="w-36 h-36 rounded-full object-cover mx-auto mb-6"
          />
          <h3 className="text-lg md:text-xl font-semibold text-gray-800">
            Mr. Kamal Agarwal
          </h3>
          <p className="text-gray-600 text-sm font-medium mb-6">
            Director
          </p>
        </div>

        {/* <!-- Description --> */}
        <div className="text-gray-700 text-sm text-justify leading-relaxed space-y-3 flex-1 flex flex-col justify-start">
          <p className="">
            Mr. Kamal Agarwal Sir, the founder of Gronext, began his entrepreneurial journey in 1997 in Surat as a small laptop distributor.
            With a clear vision and unwavering dedication, he expanded Gronext into a respected organization that now operates six branches,
            offering a wide range of electronic product categories.
          </p>
          <p className="">
            In 2004, he further strengthened his presence in the industry by establishing Digital World,
            an electronics retail Store in Surat. Under his leadership,
            Digital World has grown into a trusted retail chain with four branches, known for quality products, customer trust, and dependable service.
          </p>
        </div>
      </div>

      {/* <!-- Card 2 --> */}
      <div className="flex flex-col justify-between bg-gray-50 rounded-2xl shadow-sm p-10 text-center hover:shadow-md transition-all">
        {/* <!-- Top Section --> */}
        <div>
          <img
            src="./src/assets/Leader/simama'am.enc"
            alt="Mrs. Siman Agarwal"
            className="w-36 h-36 rounded-full object-cover mx-auto mb-6"
          />
          <h3 className="text-lg md:text-xl font-semibold text-gray-800">
            Mrs. Sima Agarwal
          </h3>
          <p className="text-gray-600 text-sm font-medium mb-6">
            Director
          </p>
        </div>

        {/* <!-- Description --> */}
        <div className="text-gray-700 text-sm text-justify leading-relaxed space-y-3 flex-1 flex flex-col justify-start">
              <p className="">
                Mrs. Sima Agarwal, Director at Gronext and Digital World, plays an essential role in guiding the companies’ administrative strength and overall development. With a disciplined approach and strong operational insight, she ensures smooth coordination across all branches while upholding high standards of service and
              </p>
              <p className="">

                professionalism. Her focus on customer satisfaction, team efficiency, and continuous improvement has contributed greatly to the organization’s reputation for reliability. Through her steady leadership, both brands continue to grow with clarity, integrity, and long-term vision for sustained success and future growth.

              </p>

        </div>
      </div>
    </div>
  </div>
</section>
  )
}