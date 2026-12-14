export const SHOW_UNCONFIRMED = process.env.NEXT_PUBLIC_SHOW_UNCONFIRMED === "true";
export const isVisible = (item: { confirmed?: boolean }) => item.confirmed !== false || SHOW_UNCONFIRMED;
