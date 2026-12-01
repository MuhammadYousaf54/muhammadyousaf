import { useState } from "react";
import GlassCard from "../ui/GlassCard";
import Reveal3D from "../ui/Reveal3D";

const ProjectCard = ({ title, description, link, image, Icon, className, index = 0, stacked = false }) => {
  const [imageError, setImageError] = useState(false);
  const safeLink = link && link !== "#" ? link : "/contact";

  return (
    <Reveal3D as="article" index={index} stacked={stacked} className={`${stacked ? "" : "h-full"} ${className || ""}`}>
      <GlassCard className="group flex h-full flex-col p-4 transition duration-300 hover:border-brand/40 hover:bg-surface-2/80 sm:p-5">
        <div className="relative mb-4 flex h-32 w-full items-center justify-center overflow-hidden rounded-xl border border-brand/10 bg-[radial-gradient(ellipse_at_top_right,rgba(61,220,151,.14),transparent_55%),linear-gradient(135deg,#102019,#07100b)] sm:h-40">
          {image && !imageError ? <img src={image} alt={title} className="h-full w-full object-cover" onError={() => setImageError(true)} /> : <><div className="absolute h-24 w-24 rounded-full bg-brand/10 blur-2xl" /><span className="relative grid h-16 w-16 place-items-center rounded-2xl border border-brand/25 bg-brand/10 text-mint shadow-[0_0_35px_rgba(61,220,151,.12)]">{Icon ? <Icon size={30} strokeWidth={1.6} aria-hidden="true" /> : <span className="font-mono text-2xl">&lt;/&gt;</span>}</span></>}
        </div>
        <h3 className="text-lg font-semibold text-text transition-colors group-hover:text-mint">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-muted">{description}</p>
        <a href={safeLink} className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-mint transition-all group-hover:gap-3">
          View project <span aria-hidden="true">-&gt;</span>
        </a>
      </GlassCard>
    </Reveal3D>
  );
};

export default ProjectCard;
