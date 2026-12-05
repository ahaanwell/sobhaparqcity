/* eslint-disable react/no-unescaped-entities */

export default function TaxesSection() {
  return (
    <section
      id="taxes"
      aria-labelledby="taxes-heading"
      className="w-full bg-white px-4 md:px-0"
    >
      <div className="max-w-5xl pt-10 mx-auto">
        <h2
          id="taxes-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Taxes and Government Charges for Sobha Parq City
        </h2>

        <div className="w-full h-px bg-gray-200 mb-6" />
        <div className="space-y-6 text-gray-800">
            <img width={1000} height={664}
              className="w-full lg:w-1/2 m-auto mb-6"
              src="/images/taxes-and-government-charges.webp"
              alt="Taxes and Government Charges"
              title="Sobha Parq City Taxes and Government Charges"
              loading="lazy"
            />
  <p>The apartment prices mentioned above are exclusive of applicable taxes, statutory fees and government charges. Buyers planning to purchase an under-construction apartment at Sobha Parq City should account for these additional expenses when estimating their total investment. The charges may vary depending on the apartment value, applicable government regulations and the latest fee structure. The detailed cost sheet will provide a unit-specific breakdown of all applicable payments.</p>

  <p><strong>Indicative taxes and government charges for Sobha Parq City apartments</strong></p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300">
      <thead>
        <tr className="bg-gray-100">
          <th className="border border-gray-300 p-3 text-left">Charge</th>
          <th className="border border-gray-300 p-3 text-left">Approximate rate or basis</th>
          <th className="border border-gray-300 p-3 text-left">Payment stage</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 p-3">GST</td>
          <td className="border border-gray-300 p-3">5% for under-construction non-affordable residential properties, without input tax credit</td>
          <td className="border border-gray-300 p-3">Collected along with construction-linked payments</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Stamp Duty</td>
          <td className="border border-gray-300 p-3">Approximately 5–6% in Karnataka, inclusive of applicable surcharge and cess</td>
          <td className="border border-gray-300 p-3">Payable during sale deed registration</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Registration Fee</td>
          <td className="border border-gray-300 p-3">1% as indicated in the sample cost sheet; buyers should verify the prevailing government rate</td>
          <td className="border border-gray-300 p-3">Payable during sale deed registration</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Property Tax</td>
          <td className="border border-gray-300 p-3">Annual tax determined by the local civic authority based on the property's location and applicable assessment criteria</td>
          <td className="border border-gray-300 p-3">Payable annually after possession</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p>The above figures are indicative and should not be treated as final quotations. Buyers should check the latest applicable government rates and refer to the official cost sheet provided for their selected apartment to understand the exact tax and registration outlay.</p>
</div>
      </div>
    </section>
  );
}