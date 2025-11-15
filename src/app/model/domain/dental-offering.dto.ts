export interface DentalOffering {
  id?: string;
  name: string;
  duration: {
    value: number;
    unit: string; // min, hour
  };
}
