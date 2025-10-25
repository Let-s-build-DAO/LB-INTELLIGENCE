import Footer from "@/components/FooterNav";
import HeaderNav from "@/components/HeaderNav";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <HeaderNav />
      <main className="my-32 max-w-7xl mx-auto">
        <section className="flex flex-col items-center justify-center text-center py-32">
          <h1 className="text-5xl md:text-6xl font-light text-[#0F0765] mb-4">
            Coming Soon
          </h1>
          <p className="text-lg text-gray-600 max-w-xl mb-8">
            We’re working hard to bring you something amazing. Stay tuned for updates!
          </p>
          <Link href={'https://www.lbdao.xyz/'}>
            <button className="text-white px-6 py-3 rounded-full bg-[#8E0EB9] transition-all">
              Learn More
            </button>
          </Link>
        </section>

      </main>
      <Footer />
    </>
  );
}
