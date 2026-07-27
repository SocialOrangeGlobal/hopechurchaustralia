"use client";

export function Beliefs() {
  return (
    <section id="beliefs" className="bg-white py-12 md:py-16 lg:py-20 text-[#111111] font-serif">
      <div className="mx-auto max-w-[900px] px-4 md:px-6 lg:px-8">

        {/* Divider */}
        <div className="w-full flex justify-center mb-12">
          <div className="w-full max-w-[800px] h-[1px] bg-black"></div>
        </div>

        {/* Beliefs List */}
        <div className="flex flex-col gap-6 md:gap-8 max-w-[800px] mx-auto text-[14px] md:text-[15px] lg:text-[16px] leading-relaxed">
          <p>
            <strong>WE BELIEVE</strong> that the Bible is God&apos;s Word. It is accurate, authoritative and applicable to our every day lives.
          </p>
          <p>
            <strong>WE BELIEVE</strong> in one eternal God who is the Creator of all things. He exists in three Persons: God the Father, God the Son and God the Holy Spirit. He is totally loving and completely holy.
          </p>
          <p>
            <strong>WE BELIEVE</strong> that sin has separated each of us from God and His purpose for our lives.
          </p>
          <p>
            <strong>WE BELIEVE</strong> that the Lord Jesus Christ as both God and man is the only One who can reconcile us to God. He lived a sinless and exemplary life, died on the cross in our place, and rose again to prove His victory and empower us for life.
          </p>
          <p>
            <strong>WE BELIEVE</strong> that in order to receive forgiveness and the &apos;new birth&apos; we must repent of our sins, believe in the Lord Jesus Christ, and submit to His will for our lives.
          </p>
          <p>
            <strong>WE BELIEVE</strong> that in order to live the holy and fruitful lives that God intends for us, we need to be baptised in water and be filled with the power of the Holy Spirit. The Holy Spirit enables us to use spiritual gifts, including speaking in tongues which is the initial evidence of baptism in the Holy Spirit.
          </p>
          <p>
            <strong>WE BELIEVE</strong> that God has individually equipped us so that we can successfully achieve His purpose for our lives which is to worship God, fulfil our role in the Church and serve the community in which we live.
          </p>
          <p>
            <strong>WE BELIEVE</strong> that God wants to heal and transform us so that we can live healthy and prosperous lives in order to help others more effectively.
          </p>
          <p>
            <strong>WE BELIEVE</strong> that our eternal destination of either Heaven or hell is determined by our response to the Lord Jesus Christ
          </p>
          <p>
            <strong>WE BELIEVE</strong> that the Lord Jesus Christ is coming back again as He promised.
          </p>
        </div>

        {/* ACC Logo */}
        <div className="mt-20 w-full flex justify-center pb-8">
          <a href="https://www.qldacc.org.au" target="_blank" rel="noopener noreferrer" className="inline-block transition-transform hover:scale-[1.02]">
            <img
              src="/images/ACC-1024x363.png"
              alt="ACC Australian Christian Churches Queensland & Northern Territory"
              className="max-w-[300px] w-full h-auto object-contain"
            />
          </a>
        </div>

      </div>
    </section>
  );
}
