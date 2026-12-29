'use client';

import { useRef, useState, useTransition } from 'react';

export type SortRow = { id: string; text: string; head: string };

type Drag = { id: string; from: number; to: number; dy: number };
type Slot = { top: number; height: number };

/**
 * Drag to reorder, with a shortcut to the top: a long queue is the reason this screen exists, and
 * dragging a card from the fortieth place to the first would be a crawl.
 *
 * Rows show the whole card, so they differ in height. The drag measures the real layout when it
 * starts instead of assuming a fixed row, which is what decides where a card lands.
 */
export function Sorter({ rows, save }: { rows: SortRow[]; save: (ids: string[]) => Promise<void> }) {
  const [items, setItems] = useState(rows);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [pending, start] = useTransition();
  const list = useRef<HTMLUListElement>(null);
  const slots = useRef<Slot[]>([]);
  const startY = useRef(0);

  function persist(next: SortRow[]) {
    setItems(next);
    start(() => {
      void save(next.map((row) => row.id));
    });
  }

  function onDown(event: React.PointerEvent<HTMLLIElement>, id: string, from: number) {
    const nodes = [...(list.current?.children ?? [])] as HTMLElement[];
    slots.current = nodes.map((node, index) => {
      const next = nodes[index + 1];
      return { top: node.offsetTop, height: next ? next.offsetTop - node.offsetTop : node.offsetHeight };
    });
    event.currentTarget.setPointerCapture(event.pointerId);
    startY.current = event.pageY;
    setDrag({ id, from, to: from, dy: 0 });
  }

  function onMove(event: React.PointerEvent<HTMLLIElement>) {
    if (!drag) return;
    const dy = event.pageY - startY.current;
    const seats = slots.current;
    const held = seats[drag.from];
    if (!held) return;

    // Where the middle of the card being carried now sits, against the seats it left behind.
    const center = held.top + dy + held.height / 2;
    let to = drag.from;
    if (dy > 0) {
      for (let i = drag.from + 1; i < seats.length; i++) if (center > seats[i].top + seats[i].height / 2) to = i;
    } else {
      for (let i = drag.from - 1; i >= 0; i--) if (center < seats[i].top + seats[i].height / 2) to = i;
    }
    setDrag({ ...drag, dy, to });
  }

  function onUp() {
    if (!drag) return;
    if (drag.to !== drag.from) {
      const next = [...items];
      const [moved] = next.splice(drag.from, 1);
      next.splice(drag.to, 0, moved);
      persist(next);
    }
    setDrag(null);
  }

  function toTop(index: number) {
    if (index === 0) return;
    const next = [...items];
    const [moved] = next.splice(index, 1);
    persist([moved, ...next]);
  }

  /** How far a row steps aside while another one is carried over it. */
  function shift(index: number) {
    if (!drag) return 0;
    const held = slots.current[drag.from]?.height ?? 0;
    if (index === drag.from) return drag.dy;
    if (drag.to > drag.from && index > drag.from && index <= drag.to) return -held;
    if (drag.to < drag.from && index >= drag.to && index < drag.from) return held;
    return 0;
  }

  return (
    <>
      <ul className="sorter" ref={list}>
        {items.map((row, index) => (
          <li
            key={row.id}
            className={drag?.id === row.id ? 'held' : undefined}
            style={{ transform: `translateY(${shift(index)}px)`, transition: drag?.id === row.id ? 'none' : undefined }}
            onPointerDown={(event) => onDown(event, row.id, index)}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            <span className="grip" aria-hidden="true" />
            <span className="line">
              <span className="head">{row.head}</span>
              <span className="body">{row.text}</span>
            </span>
            <button
              type="button"
              className="totop"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => toTop(index)}
              disabled={index === 0}
              aria-label="Levar para o topo"
            >
              Topo
            </button>
          </li>
        ))}
      </ul>
      <p className="note">{pending ? 'Salvando...' : 'Arraste para mudar a ordem. Salva sozinho.'}</p>
    </>
  );
}
