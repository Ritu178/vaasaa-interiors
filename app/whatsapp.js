import { center } from "./content";

// Builds a WhatsApp link with the message already typed.
// While center.whatsapp is empty, WhatsApp opens and asks who to send it to.
export const waLink = (text = `Hello ${center.name}, I want to know more about your classes.`) =>
  `https://wa.me/${center.whatsapp}?text=${encodeURIComponent(text)}`;
