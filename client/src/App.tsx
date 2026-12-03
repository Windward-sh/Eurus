import { Logo } from "./Logo";

export function App() {

  return (

    <main className="grid min-h-screen place-items-center bg-[#0a0a0a] px-6 py-16 font-sans text-[#fafafa]">

      <div className="flex w-full max-w-3xl flex-col items-center text-center">

        <Logo className="mb-8 h-20 sm:h-24" />

        <h1 className="text-6xl tracking-tight sm:text-7xl">Windward</h1>

        <p className="mt-3 font-body text-lg text-[#737373]">The last best human software.</p>

      </div>

    </main>

  );

}
