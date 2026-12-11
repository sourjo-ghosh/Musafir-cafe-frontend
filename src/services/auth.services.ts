export type IUser = {
    id: string;
    name: string;
    email: string;
}

export type LoginPayload = {
    email: string;
    password: string;
}

export type RegisterPayload = {
    first_name: string;
    last_name: string;
    email: string;
    role: string,
    phone_number: string;
    address: string;
    password: string;
}

const api_url = process.env.NEXT_PUBLIC_API_URL;

export async function getMe(): Promise<IUser | null> {
    try {
        const res = await fetch(`${api_url}/api/auth/me`, {
            method: "GET",
            credentials: "include",
            cache: "no-store",
        })
        if (!res.ok) {
            const errBody = await res.json().catch(() => ({}));
            throw new Error(errBody.message || `Login failed (${res.status})`);
        }
        const data = await res.json()
        if (!data) {
            return null;
        }
        return data.user ?? data;
    } catch (errror) {
        console.error("Error fetching user data:", errror);
        return null;
    }
}

export async function login(payload: LoginPayload): Promise<IUser | null> {

    const res = await fetch(`${api_url}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
    });
    if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.message || `Login failed (${res.status})`);
    }
    const data = await res.json();
    return data.user ?? data;
}

export async function register(payload: RegisterPayload): Promise<IUser> {
    const res = await fetch(`${api_url}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
    });

    if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.message || `Registration failed (${res.status})`);
    }

    const data = await res.json();
    return data.user ?? data;
}

export async function logout(): Promise<void> {
    const res = await fetch(`${api_url}/api/auth/logout`, {
        method: "POST",
        credentials: "include",
    });

    if (!res.ok) {
        throw new Error("Logout failed");
    }
}