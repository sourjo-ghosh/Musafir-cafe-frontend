export interface IUser {
    user_id: number,
    first_name: string,
    last_name: string,
    email: string,
    role: "customer"   
}

export interface IRegisterPayload{
    first_name: string,
    last_name: string,
    email: string,
    password: string,
    phone_number: string,
    address: string,
}

export interface ILoginPayload{
    email: string,
    password: string,
}
