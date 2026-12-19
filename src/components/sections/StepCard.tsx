interface StepCardProps {
  step: number;
  title: string;
  desc: string;
  image?: string;
  isLast?: boolean;
}

export function StepCard({ step, title, desc, image, isLast = false }: StepCardProps) {
  return (
    <div className="relative bg-white rounded-2xl border border-[#0B4D3A]/10 overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group">
      {image && (
        <div className="h-32 sm:h-36 bg-[#0B4D3A] relative overflow-hidden">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-500"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#05241B]/70 via-transparent to-transparent"
            aria-hidden="true"
          />
          <span className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-[#0B4D3A]/92 text-[#E8D29B] border border-[#C9A24B]/60 font-display text-base font-bold flex items-center justify-center tabular-nums shadow">
            0{step}
          </span>
        </div>
      )}
      <div className="p-5 flex flex-col items-start flex-1">
        {!image && (
          <div className="flex items-center justify-between w-full mb-4">
            <span className="w-11 h-11 rounded-xl bg-[#0B4D3A] text-[#E8D29B] font-display text-lg font-bold flex items-center justify-center tabular-nums">
              0{step}
            </span>
            {!isLast && (
              <span
                aria-hidden="true"
                className="hidden lg:block h-px flex-1 ml-4 bg-[#C9A24B]/40"
              />
            )}
          </div>
        )}
        <h3 className="font-display text-lg font-bold text-[#0B4D3A] mb-2">
          {title}
        </h3>
        <p className="text-sm text-[#3F554C] leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
