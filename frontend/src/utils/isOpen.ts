/**
 * Returns whether FFC is currently open based on Nepal time (UTC+5:45).
 * Hours: Sun-Thu & Sat: 7AM-9PM, Fri: 7AM-5PM
 */
export const isOpenNow = (): { open: boolean; label: string } => {
  const now = new Date();
  // Convert to Nepal time
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const nepalMs = utcMs + 5.75 * 3600000;
  const nepal = new Date(nepalMs);

  const day = nepal.getDay(); // 0=Sun
  const hour = nepal.getHours();
  const minute = nepal.getMinutes();
  const timeDecimal = hour + minute / 60;

  // Friday (day 5): 7AM - 5PM
  if (day === 5) {
    if (timeDecimal >= 7 && timeDecimal < 17) {
      return { open: true, label: "Open · Closes 5 PM" };
    }
    return { open: false, label: "Closed · Opens 7 AM" };
  }

  // All other days: 7AM - 9PM
  if (timeDecimal >= 7 && timeDecimal < 21) {
    return { open: true, label: "Open · Closes 9 PM" };
  }
  return { open: false, label: "Closed · Opens 7 AM" };
};
