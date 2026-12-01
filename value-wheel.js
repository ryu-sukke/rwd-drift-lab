function createValueWheels(sliders) {
  const pixelsPerStep = 12;
  const refresh = sliders.flatMap((input) => {
    const label = input.labels[0];
    const output = label?.querySelector("output");
    if (!output) return [];

    const wheel = document.createElement("span");
    wheel.className = "value-wheel";
    wheel.tabIndex = 0;
    wheel.setAttribute("role", "spinbutton");
    wheel.setAttribute("aria-label", label.firstChild.textContent.trim());
    wheel.setAttribute("aria-valuemin", input.min);
    wheel.setAttribute("aria-valuemax", input.max);
    output.before(wheel);
    wheel.append(output);
    output.setAttribute("aria-hidden", "true");

    const step = input.step === "any" ? 0.001 : Number(input.step || 1);
    const precision = String(step).split(".")[1]?.length ?? 0;
    const format = (value) => `${value.toFixed(precision)} mm`;
    const candidates = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map((offset) => {
      const option = document.createElement("span");
      option.className = "value-wheel-candidate";
      option.setAttribute("aria-hidden", "true");
      option.style.setProperty("--candidate-offset", offset);
      wheel.append(option);
      return { offset, option };
    });

    function updateCandidates() {
      const shown = Number.parseFloat(output.value);
      for (const { offset, option } of candidates) {
        const proposed = Number(
          (input.valueAsNumber + offset * step).toFixed(precision),
        );
        option.textContent =
          proposed < Number(input.min) || proposed > Number(input.max)
            ? ""
            : format(Number((shown + offset * step).toFixed(precision)));
      }
    }

    function adjust(steps) {
      const previous = input.value;
      if (input.step === "any") {
        input.valueAsNumber = Number(
          (input.valueAsNumber + steps * 0.001).toFixed(3),
        );
      } else {
        input.stepUp(steps);
      }
      if (input.value !== previous) {
        input.dispatchEvent(new Event("input", { bubbles: true }));
      }
    }

    let drag;
    wheel.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || drag) return;
      event.preventDefault();
      wheel.focus({ preventScroll: true });
      wheel.setPointerCapture(event.pointerId);
      drag = { id: event.pointerId, y: event.clientY };
      updateCandidates();
      const bounds = output.getBoundingClientRect();
      wheel.style.setProperty("--candidate-x", `${bounds.right}px`);
      wheel.style.setProperty(
        "--candidate-y",
        `${bounds.top + bounds.height / 2}px`,
      );
      wheel.setAttribute("data-dragging", "");
    });
    wheel.addEventListener("pointermove", (event) => {
      if (drag?.id !== event.pointerId) return;
      const steps = Math.trunc((drag.y - event.clientY) / pixelsPerStep);
      if (steps) {
        drag.y -= steps * pixelsPerStep;
        adjust(steps);
      }
    });
    function endDrag(event) {
      if (drag?.id !== event.pointerId) return;
      drag = null;
      wheel.removeAttribute("data-dragging");
    }
    wheel.addEventListener("pointerup", endDrag);
    wheel.addEventListener("pointercancel", endDrag);
    wheel.addEventListener("lostpointercapture", endDrag);
    wheel.addEventListener("click", (event) => event.preventDefault());
    wheel.addEventListener(
      "wheel",
      (event) => {
        if (event.ctrlKey || !event.deltaY) return;
        event.preventDefault();
        adjust(-Math.sign(event.deltaY));
      },
      { passive: false },
    );
    wheel.addEventListener("keydown", (event) => {
      if (event.key === "ArrowUp" || event.key === "ArrowDown") {
        event.preventDefault();
        adjust(event.key === "ArrowUp" ? 1 : -1);
      }
    });

    return [
      () => {
        if (wheel.getAttribute("aria-valuenow") !== input.value)
          wheel.setAttribute("aria-valuenow", input.value);
        if (wheel.getAttribute("aria-valuetext") !== output.value)
          wheel.setAttribute("aria-valuetext", output.value);
        if (drag) updateCandidates();
      },
    ];
  });
  return () => refresh.forEach((update) => update());
}
