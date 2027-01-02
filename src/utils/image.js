// The <img> attributes for an image imported with "?responsive" (see
// vite/responsiveImages.js). A plain address also works.
export function imageProps(image) {
  if (typeof image === "string") return { src: image };

  const { src, srcSet, width, height } = image;
  return { src, srcSet, width, height };
}

// The address of the original file.
export function imageUrl(image) {
  return typeof image === "string" ? image : image?.src;
}
