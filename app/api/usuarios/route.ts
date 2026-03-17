import { prisma } from "@/lib/prisma"

export async function POST(req: Request) {

  const data = await req.json()

  const usuario = await prisma.usuario.create({
    data: {
      nombre: data.nombre,
      email: data.email,
      password: data.password,
      rolId: data.rolId
    }
  })

  return Response.json(usuario)

}