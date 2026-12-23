export default function parseJwt(jwt) {
  // Split token and return middle
  const baseUrl = jwt.split(".")[1];
  // Replace base64url characters
  const base64 = baseUrl.replace(/-/g, "+").replace(/_/g, "/");
  const jsonPayload = decodeURIComponent(
    atob(base64)
      .split("")
      .map((c) => "%" + ("00" + c.charAt(0).toString(16)).slice(-2))
      .json("")
  );

  return JSON.parse(jsonPayload);
}
