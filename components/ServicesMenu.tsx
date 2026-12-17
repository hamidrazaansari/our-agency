"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { services, slug, type ServiceRow } from "@/lib/site";

const isPhone = () => matchMedia("(max-width:900px)").matches;
const at = (i: number) => ({ "--i": i }) as CSSProperties;

const OPENED = "services-menu-open";
const CHECK = "M5 12.5l4.500 4.500L19 7.500";

function Icon({ path }: { path: string }) {
  return (
    <svg className="sm-ic" viewBox="0 0 24 24" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

/** Heading plus the list of sub-service titles. */
function Pane({ service: s, title, close }: { service: ServiceRow; title: string; close: () => void }) {
  const id = slug(s.title);
  // Services without sub-services list what they include, linking to the service itself.
  const items =
    s.subs?.map((x) => ({ title: x.title, icon: x.icon, id: slug(x.title) })) ??
    s.includes?.map((title) => ({ title, icon: CHECK, id })) ??
    [];
  return (
    <>
      <div className="sm-h">
        <b>{title}</b>
        <a href={`/services#${id}`} onClick={close}>
          View details <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
      <ul className="sm-g">
        {items.map((x, k) => (
          <li key={x.title} style={at(k)}>
            <a href={`/services#${x.id}`} onClick={close}>
              <Icon path={x.icon} />
              <span>{x.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

/**
 * One services dropdown of the main nav. Desktop shows one per group: a group with a single
 * service lists its sub-services directly, otherwise services are on the left and the active
 * one's details on the right. Phone has one "Services" menu (no group) as an accordion.
 * Content comes from `services` in lib/site.ts.
 */
export function ServicesMenu({
  label,
  group,
  current,
}: {
  label: string;
  group?: ServiceRow["group"];
  current: boolean;
}) {
  const list = group ? services.filter((s) => s.group === group) : services;
  const solo = list.length === 1;
  const menuId = `services-menu-${group ?? "all"}`;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0); // -1: all collapsed (phone only)
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef(0);
  const pickTimer = useRef(0);
  const byHover = useRef(false);

  const show = () => {
    document.dispatchEvent(new Event(OPENED)); // closes the other dropdown
    setActive(isPhone() ? -1 : 0);
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const outside = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (root.current?.contains(document.activeElement)) trigger.current?.focus();
      setOpen(false);
    };
    document.addEventListener(OPENED, close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener(OPENED, close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  useEffect(
    () => () => {
      clearTimeout(closeTimer.current);
      clearTimeout(pickTimer.current);
    },
    [],
  );

  // Hover is for mice only; touch and keyboard use click.
  const enter = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || isPhone()) return;
    clearTimeout(closeTimer.current);
    if (open) return;
    byHover.current = true;
    show();
  };
  const leave = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || isPhone()) return;
    clearTimeout(pickTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 220);
  };
  // Short delay so a diagonal move towards the right pane does not switch service.
  const hoverPick = (e: PointerEvent, i: number) => {
    if (e.pointerType !== "mouse" || isPhone()) return;
    clearTimeout(pickTimer.current);
    pickTimer.current = window.setTimeout(() => setActive(i), 90);
  };
  const close = () => setOpen(false);

  return (
    <div className={["smenu", group ? "wide-only" : "phone-only", open && "open"].filter(Boolean).join(" ")} ref={root} onPointerEnter={enter} onPointerLeave={leave}>
      <button
        type="button"
        ref={trigger}
        className={current ? "sm-t on" : "sm-t"}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => {
          // The first click after a hover-open keeps the panel open; the next one closes it.
          const keep = open && byHover.current;
          byHover.current = false;
          if (keep) return;
          if (open) close();
          else show();
        }}
      >
        {label}
        <svg className="sm-v" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2.5 4.5 6 8l3.5-3.5" />
        </svg>
      </button>

      <div className={solo ? "sm-p solo" : "sm-p"} id={menuId}>
        <div className="sm-c" data-lenis-prevent>
          {solo ? (
            <div className="sm-si">
              <Pane service={list[0]} title={label} close={close} />
            </div>
          ) : (
            <ul className="sm-l" style={{ "--a": Math.max(active, 0), "--n": list.length } as CSSProperties}>
              {list.map((s, i) => {
                const on = active === i;
                const id = slug(s.title);
                return (
                  <li key={s.title} className={on ? "sm-i on" : "sm-i"} style={at(i)}>
                    <button
                      type="button"
                      className="sm-m"
                      aria-expanded={on}
                      aria-controls={`${menuId}-${id}`}
                      onPointerEnter={(e) => hoverPick(e, i)}
                      onPointerLeave={() => clearTimeout(pickTimer.current)}
                      onClick={() => setActive(on && isPhone() ? -1 : i)}
                    >
                      <Icon path={s.icon} />
                      <span>{s.title}</span>
                      <svg className="sm-v" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M4.5 2.5 8 6l-3.5 3.5" />
                      </svg>
                    </button>
  
                    <div className="sm-s" id={`${menuId}-${id}`}>
                      <div className="sm-si">
                        <Pane service={s} title={s.title} close={close} />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
          <div className="sm-f">
            <span>See your new homepage before you pay.</span>
            <a href="/services" onClick={close}>
              See all services <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
