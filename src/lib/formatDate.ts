// en-GB cho đúng dạng dd/mm/yyyy; cố định múi giờ để không lệch ngày khi server chạy UTC
const formatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "Asia/Ho_Chi_Minh",
});

export function formatDate(date: string) {
  return formatter.format(new Date(date));
}
