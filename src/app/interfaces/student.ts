export interface Student {
    id: number;
    name: string;
    registrationNb: number;
    courses: { id: number }[];
}
