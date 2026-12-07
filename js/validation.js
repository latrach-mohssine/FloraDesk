// Expression régulière pour les URL des images

const imageRegex =
  /^https?:\/\/[^/\s?#]+\/[^\s?#]*(\.(?:jpg|jpeg|png|webp|gif))?(\?\S*)?$/i;

// Vérification de l'URL de l'image (facultative)

export function isImageValid(value) {
  const image = value.trim();
  return image === "" || imageRegex.test(image);
}
