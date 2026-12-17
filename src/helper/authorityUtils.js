export const getAuthorityTitle = (value) => {
  const map = {
    director: "Director",
    gm: "GM",
    manager: "Manager",
    dm: "DM",
    am: "AM",
  };
  return map[value] || "Unknown";
};
