// Replace with your deployed Render backend URL after deployment
export const BACKEND_URL = "https://faq-chatbot-backend-b4sy.onrender.com";

export async function uploadDocument(file) {
  const formData = new FormData();
  formData.append("document", file);

  const response = await fetch(`${BACKEND_URL}/api/upload-doc`, {
    method: "POST",
    body: formData,
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Upload failed. Please try again.");
  return data;
}

export async function sendMessage(docId, question, history) {
  const response = await fetch(`${BACKEND_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ doc_id: docId, question, history }),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Something went wrong. Please try again.");
  return data;
}
