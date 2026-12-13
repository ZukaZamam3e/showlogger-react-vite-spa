export interface VinylRecord {
  vinylRecordId: number;
  artist: string;
  albumTitle: string;
  releaseDate?: Date;
  purchaseDate?: Date;
  costAmt?: number;
  notes?: string;
}

export const createVinylRecord = () => {
  const newVinylRecord: VinylRecord = {
    vinylRecordId: -1,
    artist: '',
    albumTitle: '',
    releaseDate: undefined,
    purchaseDate: undefined,
    costAmt: undefined,
    notes: undefined,
  };
  return newVinylRecord;
};

export const formatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
