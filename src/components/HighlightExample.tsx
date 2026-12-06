interface HighlightExampleProps {
  en: string;
  highlight: string;
  vi: string;
  tone?: 'ving' | 'tov' | 'both';
}

export function HighlightExample({
  en,
  highlight,
  vi,
  tone = 'ving',
}: HighlightExampleProps) {
  const toneClass =
    tone === 'tov'
      ? 'text-[#9A3412] font-semibold underline decoration-[#B45309]/40 underline-offset-4'
      : tone === 'both'
        ? 'text-[#3730A3] font-semibold underline decoration-[#3730A3]/35 underline-offset-4'
        : 'text-[#0B6655] font-semibold underline decoration-[#0D7A66]/40 underline-offset-4';

  const index = highlight ? en.toLowerCase().indexOf(highlight.toLowerCase()) : -1;

  return (
    <div className="space-y-0.5">
      <p className="text-[15px] leading-relaxed text-[#112A2C]" lang="en">
        {index >= 0 ? (
          <>
            {en.slice(0, index)}
            <strong className={toneClass}>{en.slice(index, index + highlight.length)}</strong>
            {en.slice(index + highlight.length)}
          </>
        ) : (
          en
        )}
      </p>
      <p className="text-[13.5px] leading-relaxed text-[#4C6466]">{vi}</p>
    </div>
  );
}
