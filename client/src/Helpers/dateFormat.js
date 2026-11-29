// Date object to yyyy-mm-dd formatcog
const dateFormat = (date) => {
  let offset = date.getTimezoneOffset();
  date = new Date(date.getTime() - offset * 60 * 1000);
  return date.toISOString().split("T")[0];
};

export default dateFormat;
