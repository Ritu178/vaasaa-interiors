// Speech to text is built into Chrome, Edge and Safari. Firefox does not have it.
// Returns a ready "listener", or null when the browser cannot do it.
export function makeRecognition() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) return null;
  const listener = new Recognition();
  listener.lang = "en-IN";
  return listener;
}
