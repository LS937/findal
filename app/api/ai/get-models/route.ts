/* import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const response = await fetch("https://openrouter.ai/api/v1/models", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Error while fetching models: ${response.status}`);
    }

    const data = await response.json();
      
      const freeModels = data.data.filter((model: any) => {
          const promptPrice = parseFloat(model.pricing.prompt || '0');
          const completionPrice = parseFloat(model.pricing.completion || '0');
          return promptPrice == 0 && completionPrice == 0;
      });

      const formattedModels = freeModels.map((model: any) => ({
          id: model.id,
          name: model.name,
          description: model.description,
          context_length: model.context_length,
          architecture: model.architecture,
          pricing: model.pricing,
          top_provider: model.top_provider
      }));

    return NextResponse.json(
      {
        models: formattedModels,
      },
      { status: 200 },
    );
  } catch (error) {
    if (error instanceof Error) {
      console.log("Error while fetching models: ", error.message);
      return NextResponse.json(
        {
          error: "Error while fetching models: " + error.message,
        },
        { status: 500 },
      );
    }
  }
}
 */