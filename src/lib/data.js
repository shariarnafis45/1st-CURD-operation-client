export const getUsers = async () => {
  const res = await fetch("http://localhost:5000/users");
  const users = await res.json();
  return users;
};
export const getUserDetails = async (id) => {
  const res = await fetch(`http://localhost:5000/users/${id}`);
  const user = await res.json();
  return user;
};
