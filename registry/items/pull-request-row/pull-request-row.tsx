import * as React from "react";

import { cn } from "@/lib/utils";

// Octicons git-merge-16 and git-pull-request-16 (MIT, GitHub).
const icons = {
  merged: {
    label: "Merged pull request",
    verb: "Merged",
    color: "fill-violet-500 dark:fill-violet-400",
    path: "M5.45 5.154A4.25 4.25 0 0 0 9.25 7.5h1.378a2.251 2.251 0 1 1 0 1.5H9.25A5.734 5.734 0 0 1 5 7.123v3.505a2.25 2.25 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.95-.218ZM4.25 13.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm8.5-4.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM5 3.25a.75.75 0 1 0 0 .005V3.25Z",
  },
  open: {
    label: "Open pull request",
    verb: "Opened",
    color: "fill-green-700 dark:fill-green-500",
    path: "M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z",
  },
} as const;

export type PullRequestStatus = keyof typeof icons;

export type PullRequestRowProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** Link to the pull request. */
  href: string;
  title: React.ReactNode;
  status: PullRequestStatus;
  /** "owner/name". The owner's GitHub avatar is shown unless `avatar` is set to null. */
  repo: string;
  number: number;
  /** Preformatted date, shown after "Merged" or "Opened". */
  date: React.ReactNode;
  /** Avatar URL. Defaults to the repo owner's GitHub avatar; pass null to hide it. */
  avatar?: string | null;
};

/** One pull request in a contribution list: status icon, title, repo line and date. Rows share borders when stacked. */
export function PullRequestRow({ href, title, status, repo, number, date, avatar, className, ...props }: PullRequestRowProps) {
  const icon = icons[status];
  const owner = repo.split("/")[0];
  const image = avatar === undefined ? `https://avatars.githubusercontent.com/${owner}?size=40` : avatar;
  const link = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:focus-visible:outline-indigo-400";
  return (
    <div
      className={cn(
        "grid grid-cols-[16px_minmax(0,1fr)] gap-x-3 border-t border-neutral-200 py-4 last-of-type:border-b sm:grid-cols-[16px_minmax(0,1fr)_auto] dark:border-neutral-800",
        className,
      )}
      {...props}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" role="img" aria-label={icon.label} className={cn("mt-1", icon.color)}>
        <path d={icon.path} />
      </svg>
      <div className="min-w-0">
        <a href={href} target="_blank" rel="noreferrer"
          className={cn("text-base leading-6 font-semibold tracking-[-0.01em] [overflow-wrap:anywhere] underline-offset-3 hover:underline", link)}>
          {title}
        </a>
        <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-sm leading-5 text-neutral-500 dark:text-neutral-400">
          {image && <img src={image} alt="" width={16} height={16} className="size-4 rounded-[4px] bg-neutral-100 dark:bg-neutral-900" />}
          <a href={`https://github.com/${repo}`} target="_blank" rel="noreferrer"
            className={cn("hover:text-neutral-950 dark:hover:text-neutral-100", link)}>
            {repo}
          </a>
          <span>#{number}</span>
        </div>
      </div>
      <div className="col-start-2 mt-1 text-[13px] leading-5 whitespace-nowrap text-neutral-500 tabular-nums sm:col-start-3 sm:mt-0 sm:text-right sm:leading-6 dark:text-neutral-400">
        {icon.verb} {date}
      </div>
    </div>
  );
}
