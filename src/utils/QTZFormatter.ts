export const QTZFormatter = (price: number) => {
  return price.toLocaleString('es-GT', {
    style: 'currency',
    currency: 'GTQ',
  });
};
