import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { ThisWeek } from "@/components/sections/ThisWeek";
import { Welcome } from "@/components/sections/Welcome";
import { Beliefs } from "@/components/sections/Beliefs";
import { Leadership } from "@/components/sections/Leadership";
import { Give } from "@/components/sections/Give";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Welcome />
        <Leadership />
        <Give />
        <Beliefs />
      </main>
      <Footer />
    </>
  );
}
