import BottomBar from "./components/BottomBar";
import NavCore from "./components/NavCore";
import TopBar from "./components/TopBar";

export default function Home() {
  return (
    <div className="relative z-10 box-border flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#0a0a0a] px-6 py-7 text-[#e8e8e8] md:px-12 md:py-10">
      <TopBar />
      <NavCore />
      <BottomBar />
    </div>
  );
}
