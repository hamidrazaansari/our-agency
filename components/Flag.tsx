import type { FlagCode } from "@/lib/site";

/** Small country flags shown next to each portfolio project. */
export function Flag({ code }: { code: FlagCode }) {
  switch (code) {
    case "us":
      return (
        <svg className="flag" viewBox="0 0 19 10" aria-hidden="true">
          <rect width="19" height="10" fill="#B22234" />
          <path d="M0 1.15h19M0 2.69h19M0 4.23h19M0 5.77h19M0 7.31h19M0 8.85h19" stroke="#fff" strokeWidth=".77" />
          <rect width="7.6" height="5.38" fill="#3C3B6E" />
          <g fill="#fff">
            {[
              [1.3, 1.1], [3.1, 1.1], [4.9, 1.1], [6.6, 1.1], [2.2, 2.2], [4, 2.2], [5.8, 2.2],
              [1.3, 3.3], [3.1, 3.3], [4.9, 3.3], [6.6, 3.3], [2.2, 4.4], [4, 4.4], [5.8, 4.4],
            ].map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r=".32" />
            ))}
          </g>
        </svg>
      );
    case "gb":
      return (
        <svg className="flag" viewBox="0 0 60 30" preserveAspectRatio="none" aria-hidden="true">
          <clipPath id="ukc">
            <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />
          </clipPath>
          <path d="M0 0v30h60V0z" fill="#012169" />
          <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6" />
          <path d="M0 0l60 30m0-30L0 30" clipPath="url(#ukc)" stroke="#C8102E" strokeWidth="4" />
          <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
          <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
        </svg>
      );
    case "fi":
      return (
        <svg className="flag" viewBox="0 0 18 11" aria-hidden="true">
          <rect width="18" height="11" fill="#fff" />
          <path d="M0 5.5h18M6.5 0v11" stroke="#002F6C" strokeWidth="3" />
        </svg>
      );
    case "si":
      return (
        <svg className="flag" viewBox="0 0 24 12" aria-hidden="true">
          <rect width="24" height="4" fill="#fff" />
          <rect y="4" width="24" height="4" fill="#005DA4" />
          <rect y="8" width="24" height="4" fill="#ED1C24" />
          <path d="M4.6 2.2h4.2v3.6c0 1.6-1.1 2.5-2.1 2.9-1-.4-2.1-1.3-2.1-2.9z" fill="#005DA4" stroke="#ED1C24" strokeWidth=".45" />
          <path d="M5 6.3l.9-1.2.8 1 .8-1.6.8 1.6.8-1 .9 1.2" fill="none" stroke="#fff" strokeWidth=".45" />
        </svg>
      );
    case "pk":
      return (
        <svg className="flag" viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="16" fill="#01411C" />
          <rect width="6" height="16" fill="#fff" />
          <circle cx="15" cy="8" r="4.2" fill="#fff" />
          <circle cx="16.2" cy="7" r="3.6" fill="#01411C" />
          <path d="M18.6 5.2l.4 1.1 1.1.1-.9.7.3 1.1-.9-.6-.9.6.3-1.1-.9-.7 1.1-.1z" fill="#fff" />
        </svg>
      );
    case "de":
      return (
        <svg className="flag" viewBox="0 0 24 15" aria-hidden="true">
          <rect width="24" height="5" fill="#000" />
          <rect y="5" width="24" height="5" fill="#DD0000" />
          <rect y="10" width="24" height="5" fill="#FFCE00" />
        </svg>
      );
    case "in":
      return (
        <svg className="flag" viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="16" fill="#fff" />
          <rect width="24" height="5.33" fill="#FF9933" />
          <rect y="10.67" width="24" height="5.33" fill="#138808" />
          <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth=".5" />
          <circle cx="12" cy="8" r=".4" fill="#000080" />
        </svg>
      );
    default:
      return null;
  }
}
