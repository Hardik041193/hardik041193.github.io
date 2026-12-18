"use client";

import { useEffect, useState } from "react";

const TYPE_MS = 70;
const DELETE_MS = 35;
const HOLD_MS = 1900;
const GAP_MS = 300;

/** Types and deletes each role in turn. Shows the first role statically when motion is reduced. */
export default function RoleTyper({ roles }: { roles: string[] }) {
  const [text, setText] = useState(roles[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = roles[roleIndex];
      charIndex += deleting ? -1 : 1;
      setText(word.slice(0, charIndex));

      let delay = deleting ? DELETE_MS : TYPE_MS;
      if (!deleting && charIndex === word.length) {
        deleting = true;
        delay = HOLD_MS;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = GAP_MS;
      }
      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, HOLD_MS);
    return () => clearTimeout(timer);
  }, [roles]);

  return (
    <div className="roles" aria-live="off">
      <span>{text}</span>
      <span className="cursor" />
    </div>
  );
}
