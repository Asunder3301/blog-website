function getExpDate(jwt) {
  // Split token and return middle
  const baseUrl = jwt.split(".")[1];
  // Replace base64url characters
  const base64 = baseUrl.replace(/-/g, "+").replace(/_/g, "/");
  // Decode middle part
  const payload = JSON.parse(atob(base64));

  // Return expiration date in milliseconds
  return payload.exp ? new Date(payload.exp * 1000) : null;
}

export default function isExpired(jwt) {
  const expDate = getExpDate(jwt);

  if (!expDate) return;

  // Check if current date is greater than expiration date
  return Date.now() >= expDate ? true : false;
}
