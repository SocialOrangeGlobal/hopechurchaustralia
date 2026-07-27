"use client";

export function Welcome() {

  return (
    <section id="welcome" className="bg-white py-10 md:py-16 lg:py-20 text-[#111111]">
      <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Main Left Column */}
          <div className="flex-1 flex flex-col items-center">
            {/* Main Heading */}
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight w-full text-center lg:text-left mb-8 md:mb-10">
              Hope Church Australia
            </h2>

            <img
              src="/images/logo-large.png"
              alt="Hope Church Logo"
              className="w-32 h-32 md:w-36 md:h-36 object-contain mb-8"
            />

            <h3 className="w-full text-center text-[20px] md:text-[22px] font-bold tracking-wide uppercase mb-8">
              WELCOME HOME
            </h3>

            <div className="w-full mb-8 flex justify-center">
              <img
                src="/images/welcome-main.jpg"
                alt="Worship"
                className="w-full h-auto object-cover rounded-sm shadow-sm"
              />
            </div>

            <p className="w-full text-center text-[14px] md:text-[15px] lg:text-[16px] mb-8 md:mb-10 font-medium leading-relaxed px-2 md:px-4">
              We are a multicultural family church in Varsity Lakes, Gold Coast. If you are looking
              for a belonging place to grow in your relationship, love for God and for one another,
              We&apos;d love to have you join us on our Sunday Worship gathering.
            </p>

            <div className="w-full flex flex-col items-center space-y-3 text-[14px] md:text-[15px] font-bold text-center mb-12">
              <p>Sun 10AM B4/175 Varsity Parade, Varsity Lakes, Gold Coast, QLD, Australia.</p>
              <br />
              <p>Sunday Worship Gathering: 10 AM</p>
              <p>Prayer: 9:15 AM (In the Upper Room)</p>
              <p>Hope Kids: Check-In 9:45 AM (From 3-5 years old to Year 1-6)</p>
              <br />
              <p>Young Adults Bible Study, Worship & Prayer Mon/Sunday fortnightly 6pmTUE:</p>
              <br />
              <p>English on the deck – Free English Conversation group 4-5PM</p>
              <br />
              <p>THURS: You Belong – Women&apos;s Morning Tea 10:30AM at Hope</p>
              <br />
              <p>FRI: Hope Youth (High school Y7-12) 6:30PM during the school terms</p>
              <br />
              <p>Connect Groups; Fortnightly meeting for Fellowship,Bible Study,Worship&Prayer</p>
              <br />
              <p>Robina;Mon Night (ENG/JPN) / Sat Night (ENG/CANTO)</p>
              <p>Varsity Lakes – Fri Night</p>
              <p>Nerang – Sat Night (ENG/MAND)</p>
              <p>North Gold Coast (Pimpama/Helensvale) – Sat Night</p>
              <br />
              <p>Contact our church office (Mon-Wed 8:30am -4pm) for more details</p>
            </div>

            <div className="w-full flex flex-col items-center gap-10 mb-12">
              <a href="https://www.youtube.com/c/Hopechurchaustralia" target="_black" rel="noopener noreferrer" className="inline-block transition-transform hover:scale-[1.02]">
                <img
                  src="/images/recorded-messages.png"
                  alt="Recorded messages"
                  className="max-w-[280px] w-full object-contain"
                />
              </a>

              <img
                src="/images/IMG_0389.jpg"
                alt="Church gathering"
                className="w-full h-auto object-cover rounded-sm shadow-sm"
              />
            </div>
          </div>

          {/* Right Column (Sidebar) */}
          <div className="w-full lg:w-[280px] shrink-0 mt-8 lg:mt-0">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col gap-6 md:gap-10 items-start justify-center">
              {/* Tile 1 */}
              <div className="flex flex-col items-center text-center w-full mx-auto max-w-[200px]">
              <a href="https://www.facebook.com/people/Hope-Community-Connect/100090989757483/" target="_blank" rel="noopener noreferrer" className="block w-full hover:opacity-90 transition-opacity">
                <img
                  src="/images/youbelong.jpg"
                  alt="Women's Morning Tea"
                  className="w-full h-auto aspect-square object-cover mb-3 shadow-sm"
                />
              </a>
              <p className="text-[#888888] text-[13px] leading-snug font-medium">
                Weekly Women&apos;s<br />Morning Tea Thurs<br />10:30AM
              </p>
            </div>

            {/* Tile 2 */}
            <div className="flex flex-col items-center text-center w-full max-w-[200px]">
              <a href="https://www.facebook.com/people/Hope-Community-Connect/100090989757483/" target="_blank" rel="noopener noreferrer" className="block w-full hover:opacity-90 transition-opacity">
                <img
                  src="/images/IMG_6167.jpg"
                  alt="English on the Deck"
                  className="w-full h-auto aspect-square object-cover mb-3 shadow-sm"
                />
              </a>
              <p className="text-[#888888] text-[13px] leading-snug font-medium">
                Free English<br />Conversation Group<br />Tue 4-5PM
              </p>
            </div>

            {/* Tile 3 */}
            <div className="flex flex-col items-center text-center w-full max-w-[200px]">
              <a href="https://www.instagram.com/hope.youth.gc" target="_blank" rel="noopener noreferrer" className="block w-full hover:opacity-90 transition-opacity">
                <img
                  src="/images/IMG_7137.jpg"
                  alt="Hope Youth"
                  className="w-full h-auto aspect-square object-cover mb-3 shadow-sm"
                />
              </a>
              <p className="text-[#888888] text-[13px] leading-snug font-medium">
                For All high Schoolers<br />Year7-12 Fri 6:30-<br />8:30PM
              </p>
            </div>

            {/* Tile 4 */}
            <div className="flex flex-col items-center text-center w-full max-w-[200px]">
              <a href="https://hopecollege.com/" target="_blank" rel="noopener noreferrer" className="block w-full hover:opacity-90 transition-opacity">
                <img
                  src="/images/IMG_7134.jpg"
                  alt="Hope College"
                  className="w-full h-auto aspect-square object-cover mb-3 shadow-sm"
                />
              </a>
              <p className="text-[#888888] text-[13px] leading-snug font-medium">
                Nationally Accredited<br />Christian Ministry &<br />Theology, Chaplaincy<br />& Skilling up courses
              </p>
            </div>

            {/* Tile 5 */}
            <div className="flex flex-col items-center text-center w-full mx-auto max-w-[200px] col-span-2 sm:col-span-1 pt-0 lg:pt-4">
              <a href="https://bethanycare.org/" target="_blank" rel="noopener noreferrer" className="block w-full hover:opacity-90 transition-opacity">
                <img
                  src="/images/Bethany-Care.png"
                  alt="Bethany Care"
                  className="w-full object-contain mb-3"
                />
              </a>
              <p className="text-[#888888] text-[13px] leading-snug font-medium">
                Disability Service -<br />Residential Care,<br />Individual, Day<br />Programs, Short Term<br />Accommodation
              </p>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
