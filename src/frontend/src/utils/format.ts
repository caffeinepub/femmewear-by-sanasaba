export function formatPKR(priceCents: bigint): string {
  const amount = Number(priceCents) / 100;
  return `PKR ${amount.toLocaleString("en-PK")}`;
}

export function getCategoryImage(category: string, index = 0): string {
  switch (category) {
    case "lingerie":
      return "/assets/generated/product-lingerie-1.dim_400x500.jpg";
    case "nightsuit":
      return index % 2 === 0
        ? "/assets/generated/product-nightsuit-1.dim_400x500.jpg"
        : "/assets/generated/product-nightsuit-2.dim_400x500.jpg";
    case "undergarment":
      return index % 2 === 0
        ? "/assets/generated/product-undergarment-1.dim_400x500.jpg"
        : "/assets/generated/product-undergarment-2.dim_400x500.jpg";
    default:
      return "/assets/generated/product-lingerie-1.dim_400x500.jpg";
  }
}

export function getProductImage(
  imageUrl: string,
  category: string,
  index = 0,
): string {
  if (imageUrl?.startsWith("/assets/")) return imageUrl;
  return getCategoryImage(category, index);
}
