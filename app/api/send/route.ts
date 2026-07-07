import { NextResponse } from "next/server";
import { Resend } from "resend";

// O Next.js vai buscar a sua chave de API das variáveis de ambiente (.env)
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, project, details } = await req.json();

    // Validação básica
    if (!name || !email || !project || !details) {
      return NextResponse.json(
        { error: "Todos os campos são obrigatórios" },
        { status: 400 },
      );
    }

    const { data, error } = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>", // No plano gratuito, fica assim até você validar um domínio próprio
      to: "pedroarthurzp@gmail.com", // Coloque o SEU e-mail aqui para receber os dados
      subject: `Novo Projeto: ${project}`,
      html: `
        <h2>Nova proposta de projeto recebida!</h2>
        <p><strong>Nome:</strong> ${name}</p>
        <p><strong>E-mail:</strong> ${email}</p>
        <p><strong>Nome do Projeto:</strong> ${project}</p>
        <p><strong>Detalhes:</strong> ${details}</p>
      `,
    });

    if (error) {
      return NextResponse.json({ error }, { status: 500 });
    }

    return NextResponse.json({ message: "E-mail enviado com sucesso!", data });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
