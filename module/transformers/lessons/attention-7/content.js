export default {
  "id": "attention-7",
  "title": "Attention",
  "concepts": [
    "QKV",
    "scaled dot product"
  ],
  "explanation": "Attention computes softmax(QKᵀ/√d) times V. The scale limits large dot products and softmax saturation.",
  "reference": "https://huggingface.co/learn/llm-course/",
  "status": "section-level"
};
