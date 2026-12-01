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
    const list = document.createElement("span");
    list.className = "value-wheel-candidates";
    list.setAttribute("aria-hidden", "true");
    output.before(list);
    const candidates = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].flatMap(
      (offset) => {
        const option = document.createElement("span");
        list.append(option);
        if (offset === 0) return [];
        option.className = "value-wheel-candidate";
        return [{ offset, option }];
      },
    );

    function updateCandidates() {
      const shown = Number.parseFloat(output.value);
      let above = 0;
      for (const { offset, option } of candidates) {
        const proposed = Number(
          (input.valueAsNumber + offset * step).toFixed(precision),
        );
        option.textContent =
          proposed < Number(input.min) || proposed > Number(input.max)
            ? ""
            : format(Number((shown + offset * step).toFixed(precision)));
        if (offset < 0 && option.textContent) above += 1;
      }
      list.style.setProperty("--candidate-above", above);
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
      drag = {
        id: event.pointerId,
        y: event.clientY,
        touchX: event.pointerType === "touch" ? event.clientX : null,
      };
      if (drag.touchX === null) showDragValues(event.clientX);
    });

    function showDragValues(pointerX) {
      updateCandidates();
      const bounds = output.getBoundingClientRect();
      const candidateX = Math.min(
        bounds.right,
        Math.max(bounds.width + 12, pointerX - 44),
      );
      let candidateY = bounds.top + bounds.height / 2;
      if (candidateX > pointerX - 36) {
        candidateY += candidateY > window.innerHeight / 2 ? -112 : 112;
      }
      wheel.style.setProperty("--drag-width", `${bounds.width}px`);
      wheel.style.setProperty("--candidate-x", `${candidateX}px`);
      wheel.style.setProperty("--candidate-y", `${candidateY}px`);
      wheel.setAttribute("data-dragging", "");
    }
    wheel.addEventListener("pointermove", (event) => {
      if (drag?.id !== event.pointerId) return;
      const steps = Math.trunc((drag.y - event.clientY) / pixelsPerStep);
      if (steps) {
        if (drag.touchX !== null) {
          showDragValues(drag.touchX);
          drag.touchX = null;
        }
        drag.y -= steps * pixelsPerStep;
        adjust(steps);
      }
    });
    function endDrag(event) {
      if (drag?.id !== event.pointerId) return;
      drag = null;
      wheel.removeAttribute("data-dragging");
      wheel.style.removeProperty("--drag-width");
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
        if (drag && drag.touchX === null) updateCandidates();
      },
    ];
  });
  return () => refresh.forEach((update) => update());
}
