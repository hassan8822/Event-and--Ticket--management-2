export type Role = "attendee" | "organizer";

export const User_Role = {
    attendee: "attendee",
    organizer: "organizer",
} as const;

export interface IUser {
    name: string;
    email: string;
    password: string;
    role?: Role;
}