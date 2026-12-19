"use client";

import { useCallback, useId, useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon } from "@hugeicons/core-free-icons";
import "./PeekRating.css";

const DEFAULT_ACTIVE = "#C8A96A";
const DEFAULT_IDLE = "#D8D6CC";

export default function PeekRating({
  count = 5,
  value = 0,
  onChange,
  activeColor = DEFAULT_ACTIVE,
  idleColor = DEFAULT_IDLE,
  size = 30,
  readOnly = false,
  label = "Rating",
  name = undefined,
}) {
  const groupId = useId();
  const [hovered, setHovered] = useState(0);
  const [focused, setFocused] = useState(0);

  const safeValue = Math.min(count, Math.max(0, Math.round(Number(value) || 0)));
  const display = hovered || focused || safeValue;

  const stars = useMemo(
    () => Array.from({ length: count }, (_, index) => index + 1),
    [count],
  );

  const commit = useCallback(
    (next) => {
      if (readOnly || typeof onChange !== "function") return;
      onChange(Math.min(count, Math.max(1, next)));
    },
    [count, onChange, readOnly],
  );

  const handleKeyDown = (event) => {
    if (readOnly) return;
    let next = safeValue || 1;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowUp":
        next = Math.min(count, (safeValue || 0) + 1);
        break;
      case "ArrowLeft":
      case "ArrowDown":
        next = Math.max(1, (safeValue || count) - 1);
        break;
      case "Home":
        next = 1;
        break;
      case "End":
        next = count;
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        commit(safeValue || 1);
        return;
      default:
        return;
    }
    event.preventDefault();
    commit(next);
    setFocused(next);
  };

  const tooltipLeft = `${((Math.max(display, 1) - 0.5) / count) * 100}%`;

  return (
    <div
      className="peek-rating"
      data-readonly={readOnly ? "true" : "false"}
      data-show-tooltip={!readOnly && (hovered > 0 || focused > 0) ? "true" : "false"}
      role="radiogroup"
      aria-label={label}
      onMouseLeave={() => setHovered(0)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(0);
      }}
      onKeyDown={handleKeyDown}
      style={{
        "--peek-active": activeColor,
        "--peek-idle": idleColor,
      }}
    >
      <span className="peek-rating__tooltip" style={{ left: tooltipLeft }} aria-live="polite">
        {display} / {count}
      </span>
      {stars.map((star) => {
        const active = star <= safeValue;
        const previewed = star <= display;
        const distance = hovered ? Math.abs(hovered - star) : 0;
        const scale = hovered
          ? Math.max(1, 1.15 - distance * 0.03)
          : focused === star
            ? 1.08
            : 1;
        const lift = hovered
          ? Math.max(0, 7 - distance * 2.5)
          : focused === star
            ? 3
            : 0;

        return (
          <button
            key={star}
            type="button"
            id={`${groupId}-${star}`}
            name={name}
            role="radio"
            aria-checked={safeValue === star}
            aria-label={`${star} star${star === 1 ? "" : "s"}`}
            tabIndex={readOnly ? -1 : safeValue === star || (safeValue === 0 && star === 1) ? 0 : -1}
            className="peek-rating__star"
            data-active={active ? "true" : "false"}
            data-previewed={previewed ? "true" : "false"}
            disabled={readOnly}
            onMouseEnter={() => !readOnly && setHovered(star)}
            onFocus={() => !readOnly && setFocused(star)}
            onClick={() => commit(star)}
            style={{
              width: size,
              height: size,
              "--peek-scale": scale,
              "--peek-lift": lift,
            }}
          >
            <HugeiconsIcon
              icon={StarIcon}
              size={size}
              strokeWidth={1.6}
              fill={previewed ? "currentColor" : "none"}
              color={previewed ? activeColor : idleColor}
              aria-hidden="true"
            />
          </button>
        );
      })}
    </div>
  );
}
