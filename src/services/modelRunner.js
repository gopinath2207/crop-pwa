import * as tmImage from '@teachablemachine/image';

let model = null;
let knowledgeBase = null;

export async function initAI() {
  try {
    // 1. Fetch our offline remedies database
    const res = await fetch('/data/remedies.json');
    knowledgeBase = await res.json();

    // 2. Point to the real model files in your public folder
    const modelURL = "/model/model.json";
    const metadataURL = "/model/metadata.json";

    // 3. Load the actual neural network into memory
    model = await tmImage.load(modelURL, metadataURL);
    
    return { ready: true };
  } catch (err) {
    console.error('Failed to load the real model. Check public/model/ files.', err);
    throw err;
  }
}

export async function runInference(canvasElement) {
  if (!model) throw new Error("AI Engine is not loaded yet.");
  
  if (!knowledgeBase) {
    const res = await fetch('/data/remedies.json');
    knowledgeBase = await res.json();
  }

  // 1. Run actual inference on the image from the camera
  const predictions = await model.predict(canvasElement);

  // 2. Sort to find the highest probability match
  let maxProb = 0;
  let predictedClassName = "";

  predictions.forEach(prediction => {
    if (prediction.probability > maxProb) {
      maxProb = prediction.probability;
      predictedClassName = prediction.className; // e.g., "tomato_early_blight"
    }
  });

  // 3. Match the AI's predicted class to our local JSON data
  const classKey = predictedClassName;
  const remedyData = knowledgeBase.remedies[classKey];

  // 4. Return the real results to the UI
  return {
    classKey,
    confidence: maxProb,
    confidencePercent: Math.round(maxProb * 100),
    isConfident: maxProb >= 0.85, // Safety shield remains active
    data: remedyData || {
      name: "Unknown Disease",
      severity: "Unknown",
      symptoms: "The model detected something, but it is not in our database.",
      organic: ["Consult an expert."],
      chemical: ["Do not apply chemicals."],
      prevention: ["Isolate the plant."]
    },
  };
}