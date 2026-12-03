
const imageRegex = /^https?:\/\/[^/\s?#]+\/[^\s?#]*(\.(?:jpg|jpeg|png|webp|gif))?(\?\S*)?$/i;


export function isImageValid(value) {
  const image = value.trim();
  return image === "" || imageRegex.test(image);
}
