export function token(input = "") {
  return input
    .toLowerCase()
    .replace(/https?:\/\//g, "")
    .replace(/[^a-z0-9]/g, "")
    .substring(0, 20);
}

