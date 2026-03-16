import React, { useRef, useState } from "react";

export default function OpenScreen({ onUnlock }) {
  const sliderRef = useRef(null);
  const [pos, setPos] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [unlocking, setUnlocking] = useState(false);

  const startDrag = () => setDragging(true);

  const stopDrag = () => {
    setDragging(false);

    const max = sliderRef.current.offsetWidth - 70;

    if (pos > max - 10) {
      setUnlocking(true);

      setTimeout(() => {
        onUnlock();
      }, 1200);
    } else {
      setPos(0);
    }
  };

  const onDrag = (e) => {
    if (!dragging) return;

    const slider = sliderRef.current.getBoundingClientRect();
    const x = e.clientX || e.touches?.[0].clientX;

    let newPos = x - slider.left - 35;
    const max = slider.width - 70;

    if (newPos < 0) newPos = 0;
    if (newPos > max) newPos = max;

    setPos(newPos);
  };

  return (
    <div
      className={`openScreen ${unlocking ? "unlockAnim" : ""}`}
      onMouseMove={onDrag}
      onMouseUp={stopDrag}
      onTouchMove={onDrag}
      onTouchEnd={stopDrag}
    >
      <div className="bgImage"></div>

      <div className="bottomContent">
        <h2 className="title">You're Invited</h2>
        <p className="subtitle">Slide to Open Invitation</p>

        <div className="sliderBar" ref={sliderRef}>
          {/* rainbow glow trail */}
          <div
            className="rainbowTrail"
            style={{ width: pos + 70 }}
          ></div>

          {/* spark particles */}
          <div
            className="spark"
            style={{ left: pos + 30 }}
          ></div>

          {/* draggable handle */}
          <div
            className="handle"
            style={{ transform: `translateX(${pos}px)` }}
            onMouseDown={startDrag}
            onTouchStart={startDrag}
          >
            ❯
          </div>

          <div className="endCircle"></div>
        </div>
      </div>
    </div>
  );
}