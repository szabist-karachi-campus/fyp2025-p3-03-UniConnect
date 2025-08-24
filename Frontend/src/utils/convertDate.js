const convertDate = (date) => {
    if (!date) return '';
    const isoDate = new Date(date);
    if (isNaN(isoDate)) return '';
    return isoDate.toISOString().split('T')[0];
  };
  
  export default convertDate;
  