"use client";

export function Leadership() {
  return (
    <section id="leadership" className="bg-white py-10 md:py-16 lg:py-20 text-[#111111]">
      <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
        
        {/* Senior Pastors */}
        <div className="flex flex-col md:flex-row gap-10 items-center md:items-start mb-20">
          <div className="w-full md:w-5/12 flex justify-center md:justify-end pr-0 md:pr-4">
            <img 
              src="/images/IMG_4569.jpeg" 
              alt="Justin and Noriko Reid" 
              className="w-full max-w-[240px] md:max-w-[280px] h-auto object-cover rounded-sm shadow-sm"
            />
          </div>
          <div className="w-full md:w-7/12 pt-2">
            <div className="text-center md:text-left mb-6">
              <h3 className="font-bold text-xl md:text-2xl lg:text-3xl">Our Senior Pastors</h3>
              <h3 className="font-bold text-xl md:text-2xl lg:text-3xl text-[#3b82f6]">Justin and Noriko Reid</h3>
            </div>
            
            <p className="text-[14px] md:text-[15px] font-medium leading-relaxed mb-5">
              <span className="font-bold text-[#3b82f6]">Justin</span> is passionate about building a healthy family and church, 
              partnering with our community, and fostering unity across the body of Christ. He has 
              many years of leadership experiences in the local church, non-profit, and the corporate 
              spheres. Justin is a spiritual father, brother, friend and mentor to many, sharing godly 
              wisdom, encouragement, and love of the Father. His love for God, the Church, people, 
              and the community is evident in him. Justin has nearly 20 years of pastoral ministry 
              experience in Australia. He loves watching football (soccer), as well as reading about 
              Biblical archaeology and early Church history.
            </p>
            
            <p className="text-[14px] md:text-[15px] font-medium leading-relaxed mb-5">
              <span className="font-bold text-[#3b82f6]">Noriko</span> is passionate about people finding freedom in Christ, to see 
              &quot;captives set free&quot; through the Father&apos;s love, as she has found herself, the inner-healing, 
              deliverance and restoration through God&apos;s love and the power of the Gospel. Her life was 
              radically transformed through a miraculous healing from an incurable mental disorder by the 
              power of the Gospel, she has been sharing her testimony with the wider body of the Christ at 
              various christian gathering and events. She brings prophetic insight through her preaching/teaching, 
              prayer-intercession and pastoral ministry. Noriko has completed Theological Training through 
              Hope College and hold a Grad-Cert in Christian Ministry and Theology.
            </p>

            <p className="text-[14px] md:text-[15px] font-medium leading-relaxed">
              Justin and Noriko have been married for 32 years and is blessed with two sons and daughters 
              in-law. They have been serving on Hope Church Team over 21 years as of 2026. Both Justin & Noriko 
              are Ordained Ministers of <span className="font-bold text-[#3b82f6]">Australian Christian Churches.</span>
            </p>
          </div>
        </div>

        {/* Leadership Team Header */}
        <div className="flex flex-col items-center gap-4 mb-12">
          <h2 className="font-bold text-xl md:text-2xl lg:text-3xl whitespace-nowrap">Our Leadership Team</h2>
          <div className="w-full flex justify-center">
            <div className="w-[80%] max-w-[400px] h-[1px] bg-gray-300"></div>
          </div>
        </div>

        {/* Leadership Team Grid Row 1 (2 people) */}
        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-8 md:gap-12 mb-10">
          <div className="flex flex-col items-center w-full sm:w-[220px] text-center max-w-[220px]">
            <a href="https://hopecollege.com/" target="_blank" rel="noopener noreferrer" className="block w-full hover:opacity-90 transition-opacity">
              <img 
                src="/images/Cath-Moore-Principal-HopeCollege.png" 
                alt="Ps Catherine Moore" 
                className="w-full h-auto aspect-square object-cover mb-4 shadow-sm"
              />
            </a>
            <p className="text-[13px] font-medium text-[#444444] leading-snug">
              Hope College PEO<br/><span className="text-[#3b82f6] font-bold">Ps Catherine Moore</span>
            </p>
          </div>
          
          <div className="flex flex-col items-center w-full sm:w-[220px] text-center max-w-[220px]">
            <a href="https://bethanycare.org/" target="_blank" rel="noopener noreferrer" className="block w-full hover:opacity-90 transition-opacity">
              <img 
                src="/images/Idris-service-manager.jpg" 
                alt="Idris Akintola" 
                className="w-full h-auto aspect-square object-cover mb-4 shadow-sm"
              />
            </a>
            <p className="text-[13px] font-medium text-[#444444] leading-snug">
              Bethany Care Service Manager -<br/><span className="text-[#3b82f6] font-bold">Idris Akintola</span>
            </p>
          </div>
        </div>

        {/* Leadership Team Grid Row 2 (5 people) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8 justify-items-center">
          <div className="flex flex-col items-center w-full max-w-[150px] text-center">
            <img src="/images/Ps-Wayne.jpg" alt="Ps Wayne Clinton" className="w-full h-auto aspect-square object-cover mb-3 shadow-sm" />
            <h4 className="font-bold text-[13px] text-[#3b82f6] mb-1">Ps Wayne Clinton</h4>
            <p className="text-[12px] font-medium text-[#555555] leading-snug">The Board Secretary<br/>Hope of the Gold Coast<br/>Ltd / Elder</p>
          </div>
          
          <div className="flex flex-col items-center w-full max-w-[150px] text-center">
            <img src="/images/Peter.jpg" alt="Peter Athanasius" className="w-full h-auto aspect-square object-cover mb-3 shadow-sm" />
            <h4 className="font-bold text-[13px] text-[#3b82f6] mb-1">Peter Athanasius</h4>
            <p className="text-[12px] font-medium text-[#555555] leading-snug">Worship Director</p>
          </div>

          <div className="flex flex-col items-center w-full max-w-[150px] text-center">
            <img src="/images/Vebs-scaled.jpg" alt="Novebry Wibowo" className="w-full h-auto aspect-square object-cover mb-3 shadow-sm" />
            <h4 className="font-bold text-[13px] text-[#3b82f6] mb-1">Novebry Wibowo</h4>
            <p className="text-[12px] font-medium text-[#555555] leading-snug">Youth Director</p>
          </div>

          <div className="flex flex-col items-center w-full max-w-[150px] text-center">
            <img src="/images/Dami.jpg" alt="Damiola Akintola" className="w-full h-auto aspect-square object-cover mb-3 shadow-sm" />
            <h4 className="font-bold text-[13px] text-[#3b82f6] mb-1">Damiola Akintola</h4>
            <p className="text-[12px] font-medium text-[#555555] leading-snug">Hope Kids Codinator</p>
          </div>

          <div className="flex flex-col items-center w-full max-w-[150px] text-center col-span-2 sm:col-span-1 lg:col-span-1">
            <img src="/images/Enio-and-Louise.jpg" alt="Enio & Louise Slazar" className="w-full h-auto aspect-square object-cover mb-3 shadow-sm" />
            <h4 className="font-bold text-[13px] text-[#3b82f6] mb-1">Enio & Louise Slazar</h4>
            <p className="text-[12px] font-medium text-[#555555] leading-snug">Hope Young Adult<br/>Movement Leders</p>
          </div>
        </div>
        
        {/* Bottom divider */}
        <div className="mt-16 w-full flex justify-center">
           <div className="w-full h-[1px] bg-gray-300"></div>
        </div>
        
      </div>
    </section>
  );
}
