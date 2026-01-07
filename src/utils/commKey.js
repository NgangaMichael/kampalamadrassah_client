export const getCommKey = (userId, latestCommId) => {
  return `comm_opened_user_${userId}_comm_${latestCommId}`;
};
