import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function POST(req: Request) {

  const body = await req.json()

  const { email, password } = body

  const usuario = await prisma.usuario.findUnique({
    where: {
      email
    }
  })

  if (!usuario) {
    return Response.json(
      { error: "Usuario no encontrado" },
      { status: 404 }
    )
  }

  if (usuario.password !== password) {
    return Response.json(
      { error: "Contraseña incorrecta" },
      { status: 401 }
    )
  }

  return Response.json({
    message: "Login correcto",
    usuario: {
      id: usuario.id,
      username: usuario.username,
      email: usuario.email
    }
  })
}