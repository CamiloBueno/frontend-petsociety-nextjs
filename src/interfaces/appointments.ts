export interface Appointment {
    id:string;
    date: Date;
    time: string;
    doctorId: string;
    petId: string;
    ownerId: string;
}