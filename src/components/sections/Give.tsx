"use client";

export function Give() {
  return (
    <section id="give" className="bg-white py-10 md:py-16 lg:py-20 text-[#111111]">
      <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
        <div className="flex flex-col items-center w-full">
          {/* Contact & Details */}
          <div className="w-full max-w-[700px] text-[13px] sm:text-[14px] md:text-[15px] leading-relaxed text-[#555555]">
            <h4 className="font-bold text-[#111111] text-[15px] md:text-[17px] mb-3">Contact us</h4>
            
            <p className="mb-3">Adress: B4/175 Varsity Parade, Varsity Lakes, QLD, Australia</p>
            <p className="mb-3">Postal Address: P.O Box 35, Varsity Lakes, QLD 4227</p>
            <p className="mb-3">Phone: (07)55510269 Hope Church Office</p>
            <p className="mb-3">Mobile</p>
            <p className="mb-1 text-[#3b82f6]">E-mail: reception@hopecollege.com</p>
            <p className="mb-3 text-[#3b82f6]">hopechurch.goldcoast@gmail.com</p>
            <p className="mb-6">Office Hours: Mon-Thurs 8:30AM – 4:30PM</p>

            <p className="mb-5">
              <strong className="text-[#3b82f6]">Hope of the Gold Coast Ltd:</strong> The Hope of the Gold Coast – Hope 
              College and Hope Church Australia. The predominant use of this 
              service is Hope College and therefore your receipt will reflect that, 
              however, Hope Church Australia donations to giving, missions, tithe 
              will also be listed. P: 0755 510 269 ABN 72070512560
            </p>

            <p className="mb-8">
              Hope Church was founded in 1993 by Founding Pastors Paul and 
              Janine Allen also the Founder of the Hope College.
            </p>

            <h4 className="font-bold text-[#111111] text-[15px] md:text-[17px] mb-3 uppercase mt-6 md:mt-8">GIVING / DONATIONS</h4>
            
            <p className="mb-3">
              <strong className="text-[#3b82f6]">TITHES / DONATION:</strong> Westpac: BSB 034 654 A/C 11 0431
            </p>
            
            <p className="mb-3">
              <strong className="text-[#3b82f6]">AUSTRALIAN MISSIONS:</strong> Westpac: BSB 034 610 A/C 26 4498 (Australian Missions)
            </p>
            
            <p className="mb-3">
              <strong className="text-[#3b82f6]">BUILDING FUND / INCOME TAX DEDUCTIBLE</strong> Westpac: BSB 034 654 A/C 11 8476
            </p>
          </div>
        </div>

        {/* Google Map Embed */}
        <div className="w-full mt-12 md:mt-16 shadow-sm rounded-sm overflow-hidden h-[300px] sm:h-[350px] md:h-[450px]">
          <iframe 
            src="https://maps.google.com/maps?q=4/175%20Varsity%20Parade,%20Varsity%20Lakes%20QLD%204227,%20Australia&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
