/* eslint-disable react/no-unescaped-entities */

import {
  FaBuilding,
  FaRupeeSign,
  FaVectorSquare,
  FaDoorOpen,
  FaLayerGroup,
  FaCity,
  FaHelmetSafety,
  FaCertificate,
  FaCalendarDay,
} from "react-icons/fa6";
import { MdApartment } from "react-icons/md";
import { ExtLink, IntLink } from "./SeoLinks";

const highlights = [
  {
    icon: <FaBuilding className="text-3xl text-primary" />,
    label: "Project Type",
    value: "Residential Township",
  },
  {
    icon: <FaRupeeSign className="text-3xl text-primary" />,
    label: "Starting Price",
    value: "₹ 1.1 Cr* Onwards",
  },
  {
    icon: <MdApartment className="text-3xl text-primary" />,
    label: "Unit Type",
    value: "1, 2, 3 & 4 BHK",
  },
  {
    icon: <FaVectorSquare className="text-3xl text-primary" />,
    label: "Unit Sizes",
    value: "750 to 2,600 sq.ft",
  },
  {
    icon: <FaDoorOpen className="text-3xl text-primary" />,
    label: "Project Status",
    value: "New Launch",
  },
  {
    icon: <FaLayerGroup className="text-3xl text-primary" />,
    label: "Land Area",
    value: "50 Acres",
  },
  {
    icon: <FaCity className="text-3xl text-primary" />,
    label: "Total Units",
    value: "4,463 Units",
  },
  {
    icon: <FaBuilding className="text-3xl text-primary" />,
    label: "Floor Structure",
    value: "3B + G + 42 Floors",
  },
  {
    icon: <FaBuilding className="text-3xl text-primary" />,
    label: "Total Wings",
    value: "24 Wings",
  },
  {
    icon: <FaBuilding className="text-3xl text-primary" />,
    label: "Total Blocks",
    value: "12 Blocks",
  },
  {
    icon: <FaHelmetSafety className="text-3xl text-primary" />,
    label: "Builder",
    value: "Sobha Limited",
  },
  {
    icon: <FaCalendarDay className="text-3xl text-primary" />,
    label: "Possession",
    value: "Dec 2031",
  },
];

export default function ProjectHighlights() {
  return (
    <section
      id="project-highlights"
      aria-labelledby="highlights-heading"
      className="w-full bg-white pt-8 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
          <h2
          id="highlights-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Sobha Parq City Overview
        </h2>
        <div className="w-full h-px bg-gray-200 mb-6" />
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          aria-label="Sobha Parq City project highlights"
        >
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl px-1 sm:px-5 py-3 sm:py-5 flex items-start gap-1 sm:gap-4 hover:shadow-sm transition-shadow duration-300"
            >
              <div aria-hidden="true" className="mt-1 flex-shrink-0">
                {item.icon}
              </div>

              <div>
                <p className="text-sm text-gray-500 leading-tight mb-1">
                  {item.label}
                </p>
                <p className="text-sm font-semibold text-gray-800 leading-snug">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
        

<div className="space-y-6 text-gray-800 mt-6">
  
<div className="space-y-6 text-gray-800">
  <p><a href="https://www.sobhaparqcity.in/" ><strong>Sobha Parq City</strong></a> is a proposed residential township by <strong>Sobha Group</strong>, planned on <strong>Hennur Main Road in North Bangalore, Karnataka</strong>. The large-scale development is designed to bring together multiple apartment configurations within a planned residential community, offering homebuyers a choice of living spaces to suit different household needs. Covering approximately <strong>50 acres</strong>, the proposed township is expected to feature <strong>12 blocks, 24 wings and around 4,463 apartments</strong>.</p>

  <p>The development is planned with a floor structure of <strong>3 basements + ground + 42 floors</strong>. Its location on <b><a href="https://www.sobhaparqcity.in/hennur">Hennur Main Road</a></b> places the proposed project in North Bangalore, an area homebuyers can evaluate based on their commuting needs, access to everyday services and preferred residential surroundings. The proposed apartment options provide choices for buyers exploring a new home in this part of Bengaluru.</p>

  <p><strong>Sobha Parq City</strong> is currently described as being in the pre-launch stage, with possession planned for <b>2031</b>. Prospective homebuyers should evaluate the project based on its proposed development scale, location, residential planning, final specifications and construction progress. As the project is at an early stage, buyers should verify the exact project address, officially released documents, applicable approvals and current RERA registration status before making a booking decision.</p>
</div>


  <h3 className="text-xl font-bold">Sobha Parq City Highlights</h3>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Project Name:</strong> Sobha Parq City</li>
    <li><strong>Developer:</strong> Sobha Group</li>
    <li><strong>Project Type:</strong> Residential Township</li>
    <li><strong>Project Status:</strong> Pre-Launch</li>
    <li><strong>Total Land Area:</strong> 50 Acres</li>
    <li><strong>Total Wings:</strong> 24</li>
    <li><strong>Total Blocks:</strong> 12</li>
    <li><strong>Total Residential Units:</strong> Approximately 4,463</li>
    <li><strong>Floor Structure:</strong> 3 Basements + Ground + 42 Floors</li>
    <li><strong>Residential Options:</strong> Apartments</li>
    <li><strong>Apartment Configurations:</strong> 1, 2, 3 and 4 BHK</li>
    <li><strong>Apartment Size Range:</strong> 750–2,600 sq. ft.</li>
    <li><strong>Starting Price:</strong> ₹1.1 Crore Onwards</li>
    <li><strong>RERA Status:</strong> Applied</li>
    <li><strong>Planned Possession:</strong> 2031</li>
  </ul>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">Sobha Parq City Township Development</h3>

  <p>
    The proposed development of <b>Sobha Parq City</b> brings together 24 residential wings within a single township spread across approximately <b>50 acres</b>. The overall planning and arrangement of the buildings will play an important role in shaping the use of internal spaces and shared infrastructure.
  </p>

  <p>
    The final master plan will provide a clearer understanding of tower placement, internal circulation, open spaces and the distribution of common facilities. Buyers should refer to the officially released plans to understand how the proposed development is organised across the site.
  </p>
  </div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">Sobha Parq City Community Living</h3>

  <p>
    <b>Sobha Parqcity</b> is proposed as a residential community centred on apartment living, with multiple configurations planned to accommodate different household requirements. This range gives prospective residents the opportunity to compare <a href="https://www.sobhaparqcity.in/apartments"><b>apartment</b></a> options according to their space needs, budget and long-term residential plans.
  </p>

  <p>
    The overall living experience will depend on the final design, shared facilities, internal infrastructure and community spaces included in the approved plan. Details about amenities and recreational provisions should be assessed separately once the developer publishes the confirmed specifications.
  </p>
  </div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">Unit Details</h3>
    <ul className="list-disc space-y-2 pl-6">
    <li><strong>1 BHK:</strong> 750 sq ft</li>
    <li><strong>2 BHK Luxe:</strong> 1,050 sq ft</li>
    <li><strong>2 BHK Grande:</strong> 1,250 sq ft</li>
    <li><strong>2 BHK Plus Home Office:</strong> 1,400 sq ft</li>
    <li><strong>3 BHK Luxe (2 Toilets):</strong> 1,750 sq ft</li>
    <li><strong>3 BHK Grande (3 Toilets):</strong> 1,950 sq ft</li>
    <li><strong>4 BHK Luxe (3 Toilets):</strong> 2,200 sq ft</li>
    <li><strong>4 BHK Grande (4 Toilets):</strong> 2,600 sq ft</li>
  </ul>
  </div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">
          USPs: Why Should You Buy an Apartment in Sobha Parq City?
    </h3>
    <p><strong>Sobha Parq City</strong> is one of the prominent luxury residential township projects of 2026, located on Hennur Main Road in North Bangalore. Spread across approximately 50 acres, the project combines premium apartments, landscaped green spaces, high-rise towers, and modern lifestyle amenities.</p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>50-acre master plan:</strong> The project spans approximately 50 acres, featuring 12 towers, 24 wings, and around 3,200 residential apartments.</li>
    <li><strong>Extensive open spaces:</strong> Around 80% of the development is planned as open space, with landscaped gardens, walking paths, and green recreational areas.</li>
    <li><strong>High-rise residential towers:</strong> The project features 12 towers with 24 wings, rising from G+36 to G+42 floors, offering elevated views of the surrounding neighbourhood.</li>
    <li><strong>Multiple apartment configurations:</strong> Buyers can choose from 1, 2, 3, and 4 BHK apartments, with proposed sizes ranging from approximately 750 to 2,800 sq. ft.</li>
    <li><strong>Grand clubhouse:</strong> A spacious clubhouse of approximately 100,000 sq. ft. and a 60,000 sq. ft. sports club provide dedicated spaces for recreation and fitness.</li>
    <li><strong>60+ lifestyle amenities:</strong> Planned facilities include swimming pools, a gym, yoga spaces, badminton courts, tennis courts, indoor games, and a mini theatre.</li>
    <li><strong>Rooftop skywalk:</strong> A proposed 10-ft-wide rooftop skywalk adds a distinctive recreational feature for residents.</li>
    <li><strong>Green and family-friendly environment:</strong> Landscaped gardens, native tree plantations, children's play areas, pet parks, and senior citizen zones support comfortable community living.</li>
    <li><strong>Prime Hennur Main Road location:</strong> The project offers connectivity to Manyata Tech Park, Hebbal, Nagawara, Outer Ring Road, and other important destinations in North Bangalore.</li>
    <li><strong>The trust of Sobha Limited:</strong> Developed by Sobha Limited, the project benefits from the developer's established experience in residential construction and real estate development.</li>
  </ul>
  </div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">
          Key Dates
    </h3>
    <p>The proposed pre-launch timeline for <strong>Sobha Parq City</strong> is as follows:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Pre-Launch:</strong> Late December 2026 to Mid-January 2027 (Tentative)</li>
  </ul>
  </div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">
          RERA
    </h3>
    <p>
      <a href="https://www.sobhaparqcity.in/rera"><b>Sobha Parq City RERA</b></a> Registration has been submitted to the Karnataka Real Estate Regulatory Authority (K-RERA) for approval. The developer has initiated the registration process and submitted the necessary documents to the regulatory authority. The official RERA registration number and project details will be updated once the application is approved and the registration is granted. Prospective buyers are advised to verify the latest RERA status before making any booking or financial commitment
    </p>
  </div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">
      Reviews
    </h3>
    <p>
      <b><a href="https://www.sobhaparqcity.in/reviews">Sobha Parq City Reviews</a></b> highlight several important aspects of the proposed residential development, including its location on Hennur Main Road, planned 50-acre township layout, and competitive starting price. The project has received a reported rating of 4.6 out of 5, reflecting positive feedback about its location, development concept, and residential planning. With its proposed integrated township features and connectivity to key parts of North Bengaluru, Sobha Parq City is attracting attention among prospective homebuyers exploring upcoming residential projects in 2026. Buyers should consider verified customer feedback, official project information, pricing, and construction updates before making a purchase decision.
    </p>
  </div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">
      Brochure
    </h3>
    <p>
      <b><a href="https://www.sobhaparqcity.in/download-brochure">Sobha Parq City Brochure</a></b> provides an overview of the proposed residential development, including its master plan, apartment floor plans, tower details, architectural specifications, location advantages, and planned amenities. The brochure helps prospective buyers understand the project's layout, apartment configurations, design features, and overall development concept. Interested homebuyers can visit this page to access the brochure PDF or submit an enquiry to request a copy and obtain additional project information.
    </p>
  </div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">
      Payment Plan
    </h3>
    <p><strong><a href="https://www.sobhaparqcity.in/payment-plan">Sobha Parq City Payment Plan</a></strong> is structured around a construction-linked payment schedule, allowing homebuyers to pay the apartment cost in stages according to the project's development progress. This payment structure distributes the financial commitment across the booking, agreement, construction, and possession stages. The proposed payment breakdown is as follows:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>10%</strong> – Payable at the time of apartment booking.</li>
    <li><strong>10%</strong> – Due upon signing the Sale Agreement.</li>
    <li><strong>70%</strong> – Payable through 15 construction-linked instalments based on project milestones.</li>
    <li><strong>10%</strong> – Payable at the time of possession.</li>
  </ul>
  </div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">
      About EOI Booking
    </h3>
    <p>The <b><a href="https://www.sobhaparqcity.in/eoi-booking">Expression of Interest (EOI)</a></b> process for <strong>Sobha Parq City</strong> allows interested buyers to register their interest before the project's official launch. Early EOI registration may provide priority consideration for apartment selection and access to applicable pre-launch offers during the official launch. Buyers can complete the EOI registration through the authorised sales and channel partner network.</p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>EOI Amount:</strong> ₹5 Lakh (Refundable, subject to applicable terms and conditions).</li>
  </ul>
  </div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">Sobha Parqcity Project Status and Development Timeline</h3>

  <p>
    Sobha Parq City is currently described as a pre-launch development, with possession planned for 2031. As the project progresses, official updates will be important for understanding its approval status, construction schedule and development milestones.
  </p>

  <p>
    The RERA registration status is currently listed as applied. Prospective buyers should verify the registration through the relevant official authority and review the sanctioned plans, contractual commitments and declared completion timeline before entering into a purchase agreement. The final project details should be confirmed through the developer's official documentation.
  </p>
  </div>

</div>


      </div>
    </section>
  );
}
