export const formatDate = (date: Date) => {
   const months: Array<string> = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
   const month = months[date.getMonth()]
   return `${month} ${date.getDate()}, ${date.getFullYear()}`;
};