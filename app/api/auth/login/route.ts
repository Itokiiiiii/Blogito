// app/api/auth/login/route.ts
import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import bcrypt from "bcryptjs";
import { createToken } from "@/lib/auth";
import { cookies } from "next/headers";

export async function POST(request: Request) {
    try {
        const { email, password } = await request.json();

        const client = await clientPromise;
        const db = client.db("blog_mongodb");

        // Buscar al usuario
        const user = await db.collection("users").findOne({ email });

        if (!user) {
            return NextResponse.json({ error: "Credenciales inválidas" }, { status: 401 });
        }

        // Verificar contraseña con el hash guardado
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return NextResponse.json({ error: "Credenciales inválidas" }, { status: 401 });
        }

        // Crear el Token
        const token = await createToken({
            id: user._id,
            email: user.email,
            username: user.username
        });

        // 4. Guardar en una Cookie segura (HttpOnly)
        const response = NextResponse.json({ message: "Login exitoso", user: user.username });

        response.cookies.set("auth_token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7200, // 2 horas
            path: "/",
        });

        return response;

    } catch (error) {
        return NextResponse.json({ error: "Error en el servidor" }, { status: 500 });
    }
}
