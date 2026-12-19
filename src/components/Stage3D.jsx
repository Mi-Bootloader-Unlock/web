import { useEffect, useRef } from "react";

// A box that shows one 3D scene. The 3D code loads in the browser only,
// so the prerendered HTML and search engines see a normal empty box.
// `onReady(controls)` receives the scene's controls (for buttons outside the 3D view).
export default function Stage3D({ scene, opts, onReady, label, className = "", style, tabIndex, onKeyDown }) {
  const ref = useRef(null);
  const optsRef = useRef(opts);
  const readyRef = useRef(onReady);
  useEffect(() => {
    optsRef.current = opts;
    readyRef.current = onReady;
  });

  useEffect(() => {
    let ctl = null;
    let dead = false;
    import("../three/scenes.js")
      .then((m) => {
        if (dead || !ref.current) return;
        ctl = m.mount(scene, ref.current, optsRef.current);
        readyRef.current?.(ctl);
      })
      .catch(() => ref.current?.classList.add("no3d"));
    return () => {
      dead = true;
      ctl?.dispose();
    };
  }, [scene]);

  return (
    <div
      ref={ref}
      className={"vw " + className}
      style={style}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      tabIndex={tabIndex}
      onKeyDown={onKeyDown}
    >
      <p className="fb">The 3D view could not load. Refresh the page to try again.</p>
    </div>
  );
}
