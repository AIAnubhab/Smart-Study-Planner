const sendMessage = async () => {
  if (!input.trim()) return;

  const userMessage = {
    role: "user",
    content: input,
  };

  setMessages((prev) => [
    ...prev,
    userMessage,
  ]);

  setInput("");

  setLoading(true);

  try {
    const API_KEY =
      import.meta.env.VITE_GEMINI_API_KEY;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text:
                    userMessage.content,
                },
              ],
            },
          ],
        }),
      }
    );

    const data =
      await response.json();

    console.log(data);

    const aiReply =
      data?.candidates?.[0]
        ?.content?.parts?.[0]?.text;

    if (aiReply) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: aiReply,
        },
      ]);
    } else {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "AI could not generate response.",
        },
      ]);
    }
  } catch (error) {
    console.log(error);

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content:
          "Something went wrong.",
      },
    ]);
  }

  setLoading(false);
};