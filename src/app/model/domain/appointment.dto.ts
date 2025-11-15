import { DentalOffering } from "./dental-offering.dto";
import { UserDto } from "./user.dto";

export enum AppointmentStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  CANCELLED = 'cancelled',
  RESCHEDULE = 'reschedule',
}

export interface Appointment {
  id?: string;
  patient: UserDto;
  dentist: UserDto;
  dateTime: Date;
  availedOffering: DentalOffering[];
  notes: {
    patient: string;
    dentist: string;
  };
  status: string;
}