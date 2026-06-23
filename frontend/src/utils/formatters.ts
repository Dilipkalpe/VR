export const formatPrice = (price: number, currency = 'USD'): string => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(price);
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
};

export const statusLabel = (status: string): string => {
  return status.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
};

export const propertyTypeLabel = (type: string): string => {
  return type.charAt(0).toUpperCase() + type.slice(1);
};
