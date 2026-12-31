// Named setups with notes, shared by AckermannSim and AArmSim.
// currentKey holds the setup restored on the next visit and by Reset.
function createSavedSetups({
  before,
  listKey,
  currentKey,
  labels,
  status,
  sliders,
  capture,
  apply,
  normalize = (values) => values,
}) {
  const readList = () => {
    try {
      const list = JSON.parse(localStorage.getItem(listKey));
      return Array.isArray(list) ? list : null;
    } catch {
      return null;
    }
  };

  const persist = (list, current) => {
    try {
      localStorage.setItem(listKey, JSON.stringify(list));
      if (current)
        localStorage.setItem(currentKey, JSON.stringify(current));
      return true;
    } catch {
      status.textContent = labels.saveFailed;
      return false;
    }
  };

  const formatDate = (time) =>
    time
      ? new Intl.DateTimeFormat(document.documentElement.lang, {
          dateStyle: "short",
          timeStyle: "short",
        }).format(time)
      : "—";

  // Keep the single setting saved by earlier versions as the first entry.
  if (readList() === null) {
    try {
      const saved = JSON.parse(localStorage.getItem(currentKey));
      const values = saved && normalize(saved);
      const changed =
        values &&
        sliders.some(
          (input) =>
            Number.isFinite(values[input.id]) &&
            values[input.id] !== Number(input.defaultValue),
        );
      if (changed)
        persist([
          {
            id: Date.now(),
            name: labels.previousSetup,
            memo: "",
            savedAt: null,
            values,
          },
        ]);
    } catch {
      // Nothing to carry over if the old value is unreadable.
    }
  }

  const element = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  };

  const details = element("details", undefined, "saved-setups");
  const empty = element("p", labels.noSavedSetups, "saved-setups-empty");
  const table = element("table");
  const headRow = table.createTHead().insertRow();
  for (const text of [
    labels.setupColumn,
    labels.savedAtColumn,
    labels.actionsColumn,
  ]) {
    const cell = element("th", text);
    cell.scope = "col";
    headRow.append(cell);
  }
  const body = table.createTBody();
  details.append(element("summary", labels.savedSetups), empty, table);
  before.before(details);

  // A replacer function keeps "$" in names literal.
  const askName = (message, name) => message.replace("{name}", () => name);

  const actions = {
    load(entry) {
      const values = normalize({ ...entry.values });
      apply(values);
      if (persist(readList() ?? [], values))
        status.textContent = labels.loaded;
    },
    overwrite(entry) {
      if (!confirm(askName(labels.confirmOverwrite, entry.name))) return;
      const values = capture();
      const list = (readList() ?? []).map((item) =>
        item.id === entry.id
          ? { ...item, values, savedAt: Date.now() }
          : item,
      );
      if (persist(list, values)) status.textContent = labels.overwritten;
      render();
    },
    delete(entry) {
      if (!confirm(askName(labels.confirmDelete, entry.name))) return;
      const list = (readList() ?? []).filter((item) => item.id !== entry.id);
      if (persist(list)) status.textContent = labels.deleted;
      render();
    },
  };

  function render() {
    const list = readList() ?? [];
    empty.hidden = list.length > 0;
    table.hidden = list.length === 0;
    body.replaceChildren(
      ...list.map((entry) => {
        const row = element("tr");
        const title = element("td");
        title.append(element("strong", entry.name));
        if (entry.memo)
          title.append(element("p", entry.memo, "saved-setups-memo"));
        const buttons = element("div", undefined, "buttons");
        for (const [key, label] of [
          ["load", labels.loadSetup],
          ["overwrite", labels.overwriteSetup],
          ["delete", labels.deleteSetup],
        ]) {
          const button = element("button", label);
          button.type = "button";
          button.setAttribute("aria-label", `${label}: ${entry.name}`);
          button.addEventListener("click", () => actions[key](entry));
          buttons.append(button);
        }
        const actionCell = element("td");
        actionCell.append(buttons);
        row.append(
          title,
          element("td", formatDate(entry.savedAt), "saved-setups-date"),
          actionCell,
        );
        return row;
      }),
    );
  }

  const dialog = element("dialog", undefined, "saved-setups-dialog");
  const form = element("form");
  form.method = "dialog";
  const nameInput = element("input");
  nameInput.type = "text";
  nameInput.maxLength = 60;
  const memoInput = element("textarea");
  memoInput.rows = 3;
  memoInput.maxLength = 500;
  const nameLabel = element("label", labels.setupName);
  nameLabel.append(nameInput);
  const memoLabel = element("label", labels.setupMemo);
  memoLabel.append(memoInput);
  const saveButton = element("button", labels.save);
  saveButton.value = "save";
  const cancelButton = element("button", labels.cancel);
  cancelButton.type = "button";
  cancelButton.addEventListener("click", () => dialog.close());
  // The save button comes first so Enter in the name field saves.
  const dialogButtons = element("div", undefined, "buttons");
  dialogButtons.append(saveButton, cancelButton);
  form.append(
    element("h2", labels.saveSetupTitle),
    nameLabel,
    memoLabel,
    dialogButtons,
  );
  dialog.append(form);
  document.body.append(dialog);

  let pendingValues;
  dialog.addEventListener("close", () => {
    if (dialog.returnValue !== "save") return;
    const savedAt = Date.now();
    const entry = {
      id: savedAt,
      name: nameInput.value.trim() || formatDate(savedAt),
      memo: memoInput.value.trim(),
      savedAt,
      values: pendingValues,
    };
    if (!persist([...(readList() ?? []), entry], pendingValues)) return;
    status.textContent = labels.saved;
    render();
    details.open = true;
    body.lastElementChild.scrollIntoView({ block: "nearest" });
  });

  render();

  return {
    openSaveDialog() {
      pendingValues = capture();
      nameInput.value = "";
      memoInput.value = "";
      status.textContent = "";
      dialog.returnValue = "";
      dialog.showModal();
    },
  };
}
