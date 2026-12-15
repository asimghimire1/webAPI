export interface UserData{ 
    id: number;
    name: string;
    email: string;
}
export const User: UserData[] = [
    { id: 1, name: "Alice", email: "alice@gmail.com" },
    { id: 2, name: "Bob", email: "bob@gmail.com" },
    { id: 3, name: "Dan", email: "dan@gmail.com" },
]