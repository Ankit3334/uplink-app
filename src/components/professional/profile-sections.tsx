import type { ReactNode } from "react";
import { GraduationCap, Pencil, Trash2, X } from "lucide-react";
import {
  experiencePeriod,
  type Education,
  type Experience,
  type Skill,
} from "@/src/lib/professional";

export function SectionCard({
  title,
  description,
  action,
  children,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-6 shadow-lg shadow-black/20">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-retro text-xl md:text-xl text-ink">
            {title}
          </h2>
          {description ? (
            <p className="mt-1 text-xl leading-relaxed text-ink/60">
              {description}
            </p>
          ) : null}
        </div>
        {action}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function IconAction({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="rounded-xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-1.5 text-ink/75 transition-colors hover:text-ink"
    >
      {children}
    </button>
  );
}

export function ExperienceList({
  experiences,
  onEdit,
  onDelete,
}: {
  experiences: Experience[];
  onEdit?: (item: Experience) => void;
  onDelete?: (id: string) => void;
}) {
  if (experiences.length === 0) {
    return (
      <p className="text-xl leading-relaxed text-ink/60">
        No experience added yet.
      </p>
    );
  }

  return (
    <ol className="space-y-5">
      {experiences.map((item, index) => (
        <li key={item.id} className="relative flex gap-4 pl-1">
          <div className="relative flex flex-col items-center">
            <span className="mt-1.5 h-3 w-3 flex-shrink-0 rounded-full border-2 border-parchment bg-gold" />
            {index < experiences.length - 1 ? (
              <span className="mt-1 w-px flex-1 bg-parchment" />
            ) : null}
          </div>
          <div className="min-w-0 flex-1 pb-1">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-xl font-semibold text-ink">
                  {item.title}
                </p>
                <p className="mt-0.5 truncate text-xl text-ink/75">
                  {item.company}
                </p>
              </div>
              {onEdit || onDelete ? (
                <div className="flex flex-shrink-0 items-center gap-1.5">
                  {onEdit ? (
                    <IconAction label="Edit experience" onClick={() => onEdit(item)}>
                      <Pencil size={13} />
                    </IconAction>
                  ) : null}
                  {onDelete ? (
                    <IconAction
                      label="Delete experience"
                      onClick={() => onDelete(item.id)}
                    >
                      <Trash2 size={13} />
                    </IconAction>
                  ) : null}
                </div>
              ) : null}
            </div>
            <p className="mt-2 text-xl text-ink/60">
              {experiencePeriod(item)}
              {item.is_current ? (
                <span className="ml-2 rounded-xl bg-gold/10 px-2 py-0.5 font-medium text-ink">
                  Current
                </span>
              ) : null}
            </p>
            {item.description ? (
              <p className="mt-2 whitespace-pre-wrap text-xl leading-relaxed text-ink/90">
                {item.description}
              </p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function EducationList({
  education,
  onEdit,
  onDelete,
}: {
  education: Education[];
  onEdit?: (item: Education) => void;
  onDelete?: (id: string) => void;
}) {
  if (education.length === 0) {
    return (
      <p className="text-xl leading-relaxed text-ink/60">
        No education added yet.
      </p>
    );
  }

  return (
    <ul className="space-y-4">
      {education.map((item) => (
        <li
          key={item.id}
          className="flex items-start gap-3 rounded-xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-3"
        >
          <div className="mt-0.5 rounded-xl bg-parchment p-2 text-ink/75">
            <GraduationCap size={16} strokeWidth={1.8} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xl font-semibold text-ink">
              {item.school}
            </p>
            {item.degree || item.field_of_study ? (
              <p className="mt-0.5 truncate text-xl text-ink/75">
                {[item.degree, item.field_of_study].filter(Boolean).join(" · ")}
              </p>
            ) : null}
            {item.start_year || item.end_year ? (
              <p className="mt-1 text-xl text-ink/60">
                {item.start_year ?? "—"} — {item.end_year ?? "Present"}
              </p>
            ) : null}
          </div>
          {onEdit || onDelete ? (
            <div className="flex flex-shrink-0 items-center gap-1.5">
              {onEdit ? (
                <IconAction label="Edit education" onClick={() => onEdit(item)}>
                  <Pencil size={13} />
                </IconAction>
              ) : null}
              {onDelete ? (
                <IconAction
                  label="Delete education"
                  onClick={() => onDelete(item.id)}
                >
                  <Trash2 size={13} />
                </IconAction>
              ) : null}
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export function SkillsList({
  skills,
  onRemove,
}: {
  skills: Skill[];
  onRemove?: (id: string) => void;
}) {
  if (skills.length === 0) {
    return (
      <p className="text-xl leading-relaxed text-ink/60">
        No skills added yet.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span
          key={skill.id}
          className="inline-flex cursor-default items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-4 py-1.5 text-xl text-ink transition-colors hover:border-wood"
        >
          {skill.name}
          {onRemove ? (
            <button
              type="button"
              aria-label={`Remove ${skill.name}`}
              onClick={() => onRemove(skill.id)}
              className="rounded-xl text-ink/60 transition-colors hover:text-ink"
            >
              <X size={12} strokeWidth={2} />
            </button>
          ) : null}
        </span>
      ))}
    </div>
  );
}
