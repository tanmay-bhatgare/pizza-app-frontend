import instance from "@/api/api";

export async function getUser({ token }) {
  const response = await instance.get("/users/me", {
    headers: { Authorization: `Bearer ${token}` },
  });

  return response;
}

export async function registerUser({ username, email, password }) {
  const response = await instance.post("/users/register/", {
    username,
    email,
    password,
  });

  return response;
}

export async function loginUser({ email, password }) {
  const formData = new FormData();
  formData.append("username", email);
  formData.append("password", password);

  const response = await instance.post("/users/login/", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response;
}
