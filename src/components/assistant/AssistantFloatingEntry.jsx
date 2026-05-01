// src/components/assistant/AssistantFloatingEntry.jsx
// Optional small helper to mount both floating button and chat window globally.
// You can include this in your MainLayout so assistant is accessible from any page.

import React, { useState, useCallback } from "react";
import AssistantFloatingButton from "./AssistantFloatingButton.jsx";
import AssistantChatWindow from "./AssistantChatWindow.jsx";

function AssistantFloatingEntry() {
  const [open, setOpen] = useState(false);

  const toggleOpen = useCallback(() => setOpen((prev) => !prev), []);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <AssistantFloatingButton open={open} onToggle={toggleOpen} />
      <AssistantChatWindow open={open} onClose={close} />
    </>
  );
}

export default AssistantFloatingEntry;