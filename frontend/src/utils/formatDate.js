export function formatDate(dateString) {
  if (!dateString) {
    return "";
  }

  return new Date(dateString + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function isCurrentMonth(dateString) {
  const date = new Date(dateString + "T00:00:00");
  const now = new Date();
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth()
  );
}
