document.addEventListener("keydown", function (e) {

  // Step 1: Check if the key pressed is CapsLock
  if (e.key !== "CapsLock") return;

  // Step 2: Get the selected text
  const selection = window.getSelection();
  const selectedText = selection.toString();

  // Step 3: If nothing is selected, do nothing
  if (!selectedText) return;

  // Step 4: Prevent CapsLock from actually toggling the system caps lock
  e.preventDefault();

  // Step 5: Decide — if mostly uppercase, go lowercase. Otherwise go uppercase.
  const upperCount = (selectedText.match(/[A-Z]/g) || []).length;
  const lowerCount = (selectedText.match(/[a-z]/g) || []).length;
  const newText = upperCount > lowerCount
    ? selectedText.toLowerCase()
    : selectedText.toUpperCase();

  // Step 6: Replace the selected text in the page
  const activeEl = document.activeElement;

  // Case A: The selection is inside an input or textarea
  if (
    activeEl &&
    (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA")
  ) {
    const start = activeEl.selectionStart;
    const end = activeEl.selectionEnd;
    const original = activeEl.value;
    const updated = original.slice(0, start) + newText + original.slice(end);

    // Google Search (and other React-based inputs) ignore direct .value changes
    // because React controls the input internally.
    // The fix: use the NATIVE input setter (from the prototype, before React overwrote it)
    // This makes React think the browser itself changed the value, so it accepts it.
    const nativeSetter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype, "value"
    ).set;
    nativeSetter.call(activeEl, updated);

    // Fire an input event — this is what tells React to sync its internal state
    activeEl.dispatchEvent(new Event("input", { bubbles: true }));

    // Restore the selection highlight
    activeEl.setSelectionRange(start, start + newText.length);
  }

  // Case B: The selection is in a contenteditable element (like Google Docs, Notion, etc.)
  else if (activeEl && activeEl.isContentEditable) {
    const range = selection.getRangeAt(0);
    range.deleteContents();
    range.insertNode(document.createTextNode(newText));
  }

});
