import RevealText from "./fx/RevealText";

export default function PageIntro({
  index,
  title,
  note,
}: {
  index: string;
  title: string;
  note?: string;
}) {
  return (
    <div className="container-x flex flex-col gap-6 pt-28 pb-10 md:pt-36 md:pb-16">
      <div className="font-mono text-xs uppercase tracking-widest text-accent">
        {index}
      </div>
      <RevealText text={title} className="display text-5xl md:text-8xl" />
      {note && <p className="max-w-md text-sm text-muted">{note}</p>}
    </div>
  );
}
