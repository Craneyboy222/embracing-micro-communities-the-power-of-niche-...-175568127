export const formatCurrency = (amount: number, currencySymbol: string = '$', decimalCount: number = 2): string => {
  try {
    return `${currencySymbol}${amount.toFixed(decimalCount)}`;
  } catch (error) {
    console.error('Error formatting currency:', error);
    return `${currencySymbol}0.00`;
  }
};