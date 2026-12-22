import Image from "next/image";

export default function AuthVisual() {
  return (
    <div className="relative flex min-h-[310px] flex-col overflow-hidden bg-gradient-to-br from-[#f8f0df] via-[#f4e8d3] to-[#e9d9bd] lg:min-h-[600px]">
      <div className="relative z-10 px-8 pt-8 text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#967743]">
          The Art of Celebration
        </p>
        <div
          aria-hidden="true"
          className="mx-auto mt-3 flex items-center justify-center gap-3"
        >
          <span className="h-px w-10 bg-[#b08d4c]/50" />
          <span className="size-2 rotate-45 border border-[#b08d4c]" />
          <span className="h-px w-10 bg-[#b08d4c]/50" />
        </div>
      </div>

      <div className="relative z-10 flex flex-1 items-center justify-center px-5 py-3 lg:px-10 lg:py-5">
        <div className="relative h-[220px] w-full max-w-[290px] lg:h-[390px] lg:max-w-[390px]">
          <Image
            src="/images/template_2/couple.png"
            alt="A newlywed couple"
            fill
            priority
            sizes="(min-width: 1024px) 390px, 290px"
            className="object-contain"
          />
        </div>
      </div>

      <div className="relative z-10 px-6 pb-8 text-center lg:px-12">
        <h2 className="font-script text-[42px] leading-none text-[#604b31] lg:text-[54px]">
          Made for your forever
        </h2>
        <p className="mx-auto mt-3 max-w-[300px] text-xs italic leading-relaxed text-[#79674e] lg:mt-4 lg:text-sm">
          Every love story deserves an invitation as beautiful as the moment itself.
        </p>
        <div
          aria-hidden="true"
          className="mt-6 flex items-center justify-center gap-2 text-[#a68545]"
        >
          <span className="h-px w-8 bg-[#b08d4c]/40" />
          <span className="text-xs">✧</span>
          <span className="h-px w-8 bg-[#b08d4c]/40" />
        </div>
      </div>
    </div>
  );
}
