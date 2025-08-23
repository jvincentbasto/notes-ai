import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const Hero = () => {
    return (
      <div className="flex justify-center items-center">
        <div className="ml-[-30px] lg:ml-[-40px]">
          <Image
            src="/logo.png"
            alt="Notes AI Logo"
            width={100}
            height={100}
            className="min-w-[120px] lg:min-w-[180px] h-auto mx-auto"
            priority
          />
        </div>
        <div className="flex items-center gap-[10px] text-[80px] lg:text-[130px] ml-[-25px] lg:ml-[-35px] mb-[-30px] lg:mb-[-40px]">
          <h1 className="leading-[1] font-black tracking-tight lowercase">
            otes
          </h1>
          {/* <span className="font-black mx-[20px]">—</span>
          <h2 className="leading-[1] font-bold tracking-tight lowercase text-primary">
            AI
          </h2> */}
        </div>
      </div>
    );
  };

  const Action = () => {
    return (
      <div className="">
        <div className="text-center">
          <p className="text-[18px] max-w-[450px] leading-relaxed">
            An app for storing your notes with an AI chatbot integration. Ask
            the chatbot anything about your notes to retrieve and summarize the
            information.
          </p>
          <div className="pt-[30px]">
            <Button asChild size="lg" className="text-lg px-6 py-4">
              <Link href="/notes">Get Started</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <main className="w-full min-h-dvh mx-auto relative min-w-[350px] px-[20px]">
      <div className="w-full min-h-screen">
        <div className="w-full min-h-screen flex justify-center items-center">
          <div className="min-w-fit p-[20px] lg:p-[40px] bg-white/90 rounded-[20px]">
            <Hero />
            <Action />
          </div>
        </div>
      </div>
      <div className="h-full w-full fixed top-0 right-0 z-[-1]">
        <div className="h-full w-full absolute top-0 left-0 bg-white"></div>
        <Image
          src="/notes1.jpg"
          alt="Notes AI Logo"
          width={300}
          height={300}
          className="h-full w-full object-cover max-md:blur-[4px] lg:blur-[0] opacity-[.5]"
          priority
        />
      </div>
    </main>
  );
}
