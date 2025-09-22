import { NextResponse } from "next/server";

const simulationResults: Record<string, string> = {
  "person-style-1": "/ravi-generated-1.jpeg",
  "person-style-2": "/ravi-generated-2.jpeg",
  "person-style-3": "/ravi-generated-3.jpeg",
  "default": "/ravi-generated-3.jpeg" 
};

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { personPhotoId } = body;

    if (!personPhotoId) {
      return NextResponse.json({ error: "Missing personPhotoId." }, { status: 400 });
    }
    
    console.log(`SIMULATION: Received request for person ID: ${personPhotoId}`);

    await sleep(1500);

    const processedImageUrl = simulationResults[personPhotoId] || simulationResults["default"];
    
    console.log(`SIMULATION: Serving pre-generated image: ${processedImageUrl}`);

    return NextResponse.json({ processedImageUrl });

  } catch (error) {
    console.error("Error in simulated API route:", error);
    return NextResponse.json({ error: "Failed to process simulated request." }, { status: 500 });
  }
}