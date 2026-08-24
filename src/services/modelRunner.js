import * as tf from '@tensorflow/tfjs';

let model = null;
let knowledgeBase = null;

export async function initAI() {
  try {
    // 1. Fetch offline database
    const res = await fetch('/data/remedies.json');
    knowledgeBase = await res.json();

    // 2. Load model from public directory (TF.js uses WebGL)
    await tf.ready();
    model = await tf.loadLayersModel('/model/model.json');

    // 3. Warm up GPU/CPU tensor pipeline
    const dummy = tf.zeros([1, 224, 224, 3]);
    model.predict(dummy).dispose();
    dummy.dispose();

    return { ready: true };
  } catch (err) {
    console.warn('Local model weights not found. Running in demo inference mode.', err);
    return { ready: true, demoMode: true };
  }
}

export async function runInference(canvasElement) {
  if (!knowledgeBase) {
    const res = await fetch('/data/remedies.json');
    knowledgeBase = await res.json();
  }

  // Preprocessing: Resize & Normalize to [-1, 1] or [0, 1]
  const tensor = tf.tidy(() => {
    const img = tf.browser.fromPixels(canvasElement);
    const resized = tf.image.resizeBilinear(img, [224, 224]);
    const normalized = resized.div(255.0); // MobileNet normalization
    return normalized.expandDims(0);
  });

  let maxProb = 0;
  let predictedClassIndex = 0;

  if (model) {
    const predictions = await model.predict(tensor).data();
    tensor.dispose();

    for (let i = 0; i < predictions.length; i++) {
      if (predictions[i] > maxProb) {
        maxProb = predictions[i];
        predictedClassIndex = i;
      }
    }
  } else {
    // Fallback simulation for testing UI before loading custom .bin weights
    tensor.dispose();
    await new Promise((r) => setTimeout(r, 400));
    maxProb = 0.92;
    predictedClassIndex = 1; // Tomato early blight
  }

  const classKey = knowledgeBase.classes[predictedClassIndex];
  const remedyData = knowledgeBase.remedies[classKey];

  return {
    classKey,
    confidence: maxProb,
    confidencePercent: Math.round(maxProb * 100),
    isConfident: maxProb >= 0.85, // 85% Confidence Shield
    data: remedyData,
  };
}