"use client";

import type { ServiceRow } from "@/lib/site";
import { useSelection } from "./Selection";

/** Clickable service rows. Picking one ticks the matching chip in the contact form. */
export function ServiceRows({ rows }: { rows: ServiceRow[] }) {
  const { services, toggleService } = useSelection();

  return (
    <ul className="svcs">
      {rows.map((row) => {
        const on = services.has(row.svc);
        return (
          <li key={row.title}>
            <button
              type="button"
              className={on ? "svc on" : "svc"}
              aria-pressed={on}
              onClick={(e) => {
                if (toggleService(row.svc)) window.NightSky?.pulse?.(e.currentTarget);
              }}
            >
              <b>
                {row.n && <i className="sn">{row.n}</i>}
                {row.title}
              </b>
              <span>{row.desc}</span>
              <i className="add" aria-hidden="true" />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
