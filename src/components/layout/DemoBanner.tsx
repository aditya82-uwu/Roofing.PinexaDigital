const AGENCY_URL = "https://www.pinexadigital.com";

export default function DemoBanner() {
  return (
    <div className="bg-black">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-2 px-4 py-2 text-center text-xs font-medium sm:text-sm">
        <span className="text-slate-300">This is a demo website built by Pinexa Digital.</span>
        <a
          href={`${AGENCY_URL}/contact?ref=roofing-demo`}
          className="font-bold text-brand-500 underline underline-offset-2 transition-colors hover:text-brand-400"
        >
          Get a website like this →
        </a>
      </div>
    </div>
  );
}
