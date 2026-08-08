export const streamChat = async (
  message: string,
  chatId: string,
  userId: string,
  onToken: (token: string) => void,
  onDebug: (nodes: string) => void,
) => {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message, chatId, userId }),
    });

    if (!response.ok) {
      throw new Error(`Failed to connect to backend: ${response.status}`);
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();

    if (!reader) throw new Error("No stream found");
    let finalText = "";

    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      const chunk = decoder.decode(value, { stream: true });

      const lines = chunk
        .split("\n")
        .filter((line) => line.startsWith("data:"));

      for (const line of lines) {
        const jsonStr = line.replace("data:", "").trim();

        if (!jsonStr) continue;

        const data = JSON.parse(jsonStr);

        if (data.type === "debug") {
          onDebug(data.node);
        }

        if (data.type === "token") {
          finalText += data.content;
          onToken(data.content);
        }

        if (data.type === "error") {
          throw new Error(data.message || "The AI backend reported an error");
        }

        if (data.type === "done") {
          return data.final || finalText;
        }
      }
    }

    return finalText;
  } catch (error) {
      if (error instanceof Error) {
          console.log("Error occured while calling ai model: ", error.message);
      }
      throw new Error("Error occured while calling ai model");
  }
};
