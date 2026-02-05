export const formatTime = (date) => {
  if (!date) return '-';

  return new Date(date).toLocaleString(undefined, {
    dateStyle: 'medium', 
    timeStyle: 'short',  
  });
};
