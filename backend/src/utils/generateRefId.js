export default function generateRefId() {
  return "BK" + Math.random().toString(36).substring(2, 8).toUpperCase();
}
