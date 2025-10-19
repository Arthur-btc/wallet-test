export type Card = {
  id?: string;
  holderName: string;
  number: string;
  expirationDate: string;
  cvv?: string | null;
};
