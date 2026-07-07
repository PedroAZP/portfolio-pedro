"use client";

import NavBar from "@/components/nav-bar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import {
  ArrowUpRight,
  CodeXml,
  Database,
  Mail,
  MapPin,
  MonitorCog,
  Phone,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { IoIosMail } from "react-icons/io";
import Divisor from "@/components/divisor";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const front = [
  {
    id: 1,
    linguagem: "HTML",
  },
  {
    id: 2,
    linguagem: "PHP",
  },
  {
    id: 3,
    linguagem: "CSS",
  },
  {
    id: 4,
    linguagem: "JavaScript",
  },
];

const back = [
  {
    id: 1,
    linguagem: "Java",
  },
  { id: 2, linguagem: "Python" },
  {
    id: 3,
    linguagem: "TypeScript",
  },
];

const frame = [
  {
    id: 1,
    linguagem: "NextJS",
  },
  { id: 2, linguagem: "Flask" },
  {
    id: 3,
    linguagem: "Spring",
  },
];

const skills = [
  {
    id: 1,
    titulo: "Front-end",
    tecnologias: ["HTML", "CSS", "TypeScript", "React"],
  },
  {
    id: 2,
    titulo: "Back-end",
    tecnologias: ["Java", "Python", "PHP"],
  },
  {
    id: 3,
    titulo: "Outras Skills",
    tecnologias: ["Git", "Docker", "N8N"],
  },
];

const education = [
  {
    id: 1,
    titulo: "Universidade Vila Velha",
    subtitulo: "Graduação em Ciência da Computação",
    descricao:
      "Foi aqui onde aprendi a base da programação e todos os seus conceitos. (2024 - 2028)",
  },
  {
    id: 2,
    titulo: "Udemy",
    subtitulo: "Curso de Python",
    descricao:
      "Aqui é onde desenvolvi meus conhecimentos em python e comecei a projetar minhas primeiras ideias para desenvolver com a linguagem. (2024)",
  },
  {
    id: 3,
    titulo: "Udemy",
    subtitulo: "Automação com N8N",
    descricao:
      "Decidi me aventurar um pouco no mundo da automação depois de ouvir falar do N8N. (2026)",
  },
];

export default function Home() {
  const [cmd, setCmd] = useState("");
  const [heroText, setHeroText] = useState("");
  const [showContent, setShowContent] = useState(false);
  const [isTyping, setIsTyping] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    project: "",
    details: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("Mensagem enviada com sucesso!");
        setFormData({ name: "", email: "", project: "", details: "" });
      } else {
        alert("Ops, algo deu errado. Tente novamente.");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const socialButtonClass =
    "w-12 h-12 bg-[#1e293b] hover:shadow-md hover:scale-[1.03] hover:bg-[#6366f1] hover:-translate-y-1";

  const iosStile =
    "backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl shadow-lg";

  function typeWriter(
    text: string,
    speed: number,
    setter: (v: string) => void,
    onDone?: () => void,
  ) {
    let i = 0;
    setIsTyping(true);
    const interval = setInterval(() => {
      setter(text.slice(0, i + 1));
      i++;
      if (i === text.length) {
        clearInterval(interval);
        setIsTyping(false);
        onDone?.();
      }
    }, speed);
  }

  useEffect(() => {
    typeWriter("./portfolio.sh", 80, setCmd, () => {
      setTimeout(() => {
        setShowContent(true);
        typeWriter(
          "Olá, sou um Estudante de Ciência da Computação",
          55,
          setHeroText,
        );
      }, 400);
    });
  }, []);
  return (
    <div>
      <NavBar />
      <div className="px-10 py-14">
        {/* Início */}
        <section id="inicio">
          <div className="grid lg:grid-cols-3 grid-cols-2 py-10">
            <div className="bg-[#0d1117] rounded-xl font-mono col-span-2">
              {/* barra de título */}
              <div className="bg-[#161b22] px-4 py-3 flex gap-2 border-b border-[#21262d]">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>

              {/* corpo */}
              <div className="p-8">
                {/* linha do prompt com cursor piscando */}
                <div className="flex items-center gap-2 text-[#58a6ff] text-sm mb-5">
                  <span className="text-[#3fb950]">❯</span>
                  <span>{cmd}</span>
                </div>

                {/* conteúdo com fade-in */}
                <div
                  className={`transition-opacity duration-500 ${showContent ? "opacity-100" : "opacity-0"}`}
                >
                  <h1 className="text-[#8083FF] text-2xl font-bold mb-4">
                    <span className="text-blue-600">$</span> {heroText}{" "}
                    {!isTyping && (
                      <span className="inline-block w-1.5 h-5 bg-[#8083FF] animate-pulse" />
                    )}
                  </h1>
                  <p className="text-[#8b949e] text-sm leading-relaxed mb-7">
                    Estou no 5° período na minha graduação em Ciência da
                    Computação pela Universidade Vila Velha, neste portifolio
                    você encontratará minha trajetoria e projetos que já
                    realizei com os conhecimentos que adquiri com o tempo.
                  </p>
                  <Link href="/#sobre">
                    <button className="border border-[#30363d] text-white px-4 py-2 rounded-md text-sm hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors cursor-pointer">
                      Explorar Projetos →
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="grid lg:grid-cols-3 grid-cols-1 gap-8">
            {/* Frontend */}
            <Card className={iosStile}>
              <CardHeader>
                <div className="flex items-center justify-center backdrop-blur-xl bg-white/5 border border-white/10 rounded-sm shadow-lg w-10 h-10">
                  <div>
                    <CodeXml className="text-[#8083FF]" />
                  </div>
                </div>
                <h1 className="text-white text-lg">FRONTEND</h1>
              </CardHeader>
              <CardContent className="text-gray-300">
                <h1>
                  Minha experiência com o frontend deu seu início no 1° período
                  da faculdade, com isso fiz desenvolvimentos de pequenos
                  projetos como o meu primeiro portifolio, além de alguns
                  formulários e jogos criados por JavaScript. Após essas
                  pequenas experiências e com a adição do meu estágio, tive um
                  desenvolvimento enorme como dev.
                </h1>
              </CardContent>
              <CardFooter className="md:flex grid grid-cols-2 gap-2">
                {front.map((item) => (
                  <div key={item.id}>
                    <Badge className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-sm shadow-lg text-[#8083FF]">
                      {item.linguagem}
                    </Badge>
                  </div>
                ))}
              </CardFooter>
            </Card>
            {/* Backend */}
            <Card className={iosStile}>
              <CardHeader>
                <div className="flex items-center justify-center backdrop-blur-xl bg-white/5 border border-white/10 rounded-sm shadow-lg w-10 h-10">
                  <div>
                    <Database className="text-[#8083FF]" />
                  </div>
                </div>
                <h1 className="text-white text-lg">BACKEND</h1>
              </CardHeader>
              <CardContent className="text-gray-300">
                <h1>
                  Minha experiência com o backend deu seu início no meu estágio,
                  com isso adquiri um conhecimento absurdo sobre essa parte "por
                  trás dos panos", de como realmente funciona a resposta que o
                  servidor passa para o usuário. Assim, aprendi bastante sobre
                  banco de dados, regras de negócio e sistemas.
                </h1>
              </CardContent>
              <CardFooter className="md:flex grid grid-cols-2 gap-2">
                {back.map((item) => (
                  <div key={item.id}>
                    <Badge className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-sm shadow-lg text-[#8083FF]">
                      {item.linguagem}
                    </Badge>
                  </div>
                ))}
              </CardFooter>
            </Card>
            {/* FramWorks */}
            <Card className={iosStile}>
              <CardHeader>
                <div className="flex items-center justify-center backdrop-blur-xl bg-white/5 border border-white/10 rounded-sm shadow-lg w-10 h-10">
                  <div>
                    <MonitorCog className="text-[#8083FF]" />
                  </div>
                </div>
                <h1 className="text-white text-lg">FRAMEWORKS</h1>
              </CardHeader>
              <CardContent className="text-gray-300">
                <h1>
                  Meu conhecimento sobre frameworks se iníciou depois que
                  consegui um estágio, foi ali que comecei a mexer e aprender
                  sobre os frameworks. Com isso, adquiri bastante conhecimento
                  sobre as diferenças entre cada um e o porque da popularidade
                  de um ser maior que o outro.
                </h1>
              </CardContent>
              <CardFooter className="md:flex grid grid-cols-2 gap-2">
                {frame.map((item) => (
                  <div key={item.id}>
                    <Badge className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-sm shadow-lg text-[#8083FF]">
                      {item.linguagem}
                    </Badge>
                  </div>
                ))}
              </CardFooter>
            </Card>
          </div>
        </section>

        {/* Sobre */}
        <section id="sobre" className=" py-20">
          <div className="flex md:flex-row flex-col gap-5">
            <div className="flex flex-col items-center gap-6 pb-10">
              <Image
                src="/img_cut.jpeg"
                alt=""
                width={250}
                height={350}
                className="rounded-sm border-2 border-[#6366f1]"
              />
              <div className="flex justify-center gap-4">
                <Link href="https://github.com/PedroAZP">
                  <Button className={socialButtonClass}>
                    <FaGithub className="w-5! h-5!" />
                  </Button>
                </Link>
                <Link href="mailto:pedroarthurzp@gmail.com">
                  <Button className={socialButtonClass}>
                    <IoIosMail className="w-5! h-5!" />
                  </Button>
                </Link>
                <Link href="https://www.linkedin.com/in/pedro-arthur-zuccolotto-pereira-056327310/">
                  <Button className={socialButtonClass}>
                    <FaLinkedin className="w-5! h-5!" />
                  </Button>
                </Link>
                <Link href="https://wa.me/5527999350572?text=Olá%20bom%20dia!%20Vim%20por%20meio%20do%20seu%20portifolio%20e%20gostaria%20de%20saber%20mais">
                  <Button className={socialButtonClass}>
                    <FaWhatsapp className="w-5! h-5!" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex flex-col gap-2 md:px-16 md:py-10 mb-20 text-gray-300">
              <h1 className="text-4xl font-bold">Pedro Arthur</h1>
              <div className="flex gap-2 text-[#6366f1]">
                <MapPin />
                Espirito Santo, BR
              </div>
              <span>
                Sou desenvolvedor FullStack voltado para a criação de websites.
                Tenho grande facilidade para aprender <br /> novos metodos e
                sempre disponível para novas oportunidades ao longo da carreira.
              </span>
            </div>
          </div>
          {/* Resumo de vida */}
          <Divisor titulo="Minha Tragetória" />
          <Card className={`${iosStile} text-white`}>
            <div className="px-5">
              <span>
                Meu interesse pela programação despertou durante a pandemia. Com
                mais tempo para jogar e acompanhar as notícias, presenciei a
                chegada em massa do home office e o estouro da bolha dev no
                mercado de trabalho. Esse cenário despertou minha curiosidade,
                eu queria entender como os sites e os jogos que eu consumia eram
                construídos/feitos. Apaixonado por essa vontade, decidi
                transformar o interesse em carreira e ingressei na faculdade.
              </span>
              <br />
              <br />
              <span>
                Quando ingressei na faculdade de Ciência da Computação, tudo era
                absolutamente novo para mim. Como não tinha conhecimento prévio
                na área, o início foi bastante complicado. No entanto, houve uma
                matéria onde me conectei de imediato e me destaquei: o
                Desenvolvimento Web. Nessa disciplina, aprendi a base de HTML,
                CSS e JavaScript. Embora tenha me afastado temporariamente do
                front-end após o primeiro período por conta da grade curricular,
                recuperei o ritmo com força total no meu estágio, onde consegui
                desenvolver minhas habilidades e conhecimentos sobre o assunto.
                Ao longo da graduação, outras matérias também despertaram meu
                interesse e me motivaram a explorar novas tecnologias, como
                Programação Orientada a Objetos (POO) e Banco de Dados (BD). Foi
                com essas matérias que aprendi Python e Java, além de abranger o
                meu conhecimento sobre frameworks, expandindo ainda mais meu
                foco como desenvolvedor.
              </span>
            </div>
          </Card>
          {/* Experiência, educação e skill */}
          <div className="grid lg:grid-cols-3 grid-cols-1 lg:gap-5 py-10">
            <div className="flex flex-col col-span-2 gap-5">
              {/* Experiências */}
              <Card className={iosStile}>
                <CardTitle className="text-[#6366f1] text-2xl font-extrabold px-6">
                  Minhas Experiências
                </CardTitle>
                <CardContent>
                  <div className="grid md:grid-cols-3 grid-cols-1 md:gap-10 gap-5">
                    {/* Início e Fim */}
                    <div className="flex flex-col gap-1">
                      <h1 className="text-[#8083FF]">2025 - Presente</h1>
                      <span className="text-gray-400 text-base">
                        Prefeitura Municipal de Cariacica
                      </span>
                    </div>
                    {/* Explicação do que fazia */}
                    <div className="flex flex-col col-span-2 gap-1">
                      <h1 className="text-[#6366f1] font-extrabold text-lg">
                        Estagiário no Setor de Desenvolvimento
                      </h1>
                      <span className="text-gray-200">
                        Fui estagiário durante 2 anos dentro da SubTI da
                        Prefeitura de Cariacica, nele participei de vários
                        projetos de sites para a Prefeitura. Foi nesse estágio
                        que adquiri skills para desenvolvedor FullStack.
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              {/* Minhas Skills */}
              <Card className={iosStile}>
                <CardTitle className="text-[#6366f1] text-2xl font-extrabold px-6">
                  Minhas Skills
                </CardTitle>
                <CardContent className="grid md:grid-cols-3 grid-cols-1 items-center gap-10">
                  {skills.map((skill) => (
                    <div key={skill.id}>
                      <h1 className="text-gray-400">{skill.titulo}</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {skill.tecnologias.map((tech) => (
                          <Badge
                            key={tech}
                            className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-sm shadow-lg text-[#8083FF]"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
            {/* Educação */}
            <Card className={`${iosStile} lg:mt-0 mt-5`}>
              <CardTitle className="text-[#6366f1] text-2xl font-extrabold px-6">
                Conhecimento
              </CardTitle>
              <CardContent>
                <div className="flex flex-col gap-5 hover:gap-6">
                  {education.map((pass) => (
                    <div
                      key={pass.id}
                      className="flex flex-col gap-1 border-l border-gray-400 px-3 hover:py-2 transition-all duration-500 ease-out hover:translate-x-2 hover:translate-y-2 hover:bg-white/3"
                    >
                      <h1 className="text-[#8083FF]">{pass.titulo}</h1>
                      <h2 className="text-[#6366f1] text-lg font-bold">
                        {pass.subtitulo}
                      </h2>
                      <span className="text-white">{pass.descricao}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
        {/* Projetos */}
        <section id="projetos">
          <Divisor titulo="Meus Projetos" />
          <div className="flex flex-col gap-10">
            {/* Projeto 1 */}
            <Card className={`grid grid-cols-3 ${iosStile} px-5`}>
              <div></div>
              <div className="col-span-2 text-white">
                O Clube de Desconto da Prefeitura de Cariacica é um projeto Full
                Stack que desenvolvi integralmente, sendo responsável desde o
                front-end e back-end até a modelagem e configuração do banco de
                dados.
                <br /> O objetivo da plataforma é oferecer benefícios e
                descontos exclusivos para servidores públicos em lojas parceiras
                do município. O sistema conta também com um painel
                administrativo completo (Backoffice), permitindo o gerenciamento
                (cadastro, atualização e desativação) de parceiros e usuários.
                <br />
                <span className="font-bold">Stack Tecnológica utilizada:</span>
                <br />
                <div className="px-2">
                  - Framework: Next.js (utilizado tanto para o front-end quanto
                  para a construção das APIs no back-end).
                  <br />
                  - Interface: shadcn/ui para componentes de UI modernos e
                  responsivos.
                  <br />
                  - Persistência de Dados: PostgreSQL como banco de dados,
                  integrado via Prisma ORM.
                  <br /> - Infraestrutura: Docker para a conteinerização do
                  ambiente de desenvolvimento do banco de dados.
                </div>
              </div>
            </Card>
            <Card className={`grid grid-cols-3 ${iosStile} px-5`}>
              <div className="col-span-2 text-white">
                O Clube de Desconto da Prefeitura de Cariacica é um projeto Full
                Stack que desenvolvi integralmente, sendo responsável desde o
                front-end e back-end até a modelagem e configuração do banco de
                dados.
                <br /> O objetivo da plataforma é oferecer benefícios e
                descontos exclusivos para servidores públicos em lojas parceiras
                do município. O sistema conta também com um painel
                administrativo completo (Backoffice), permitindo o gerenciamento
                (cadastro, atualização e desativação) de parceiros e usuários.
                <br />
                <span className="font-bold">Stack Tecnológica utilizada:</span>
                <br />
                <div className="px-2">
                  - Framework: Next.js (utilizado tanto para o front-end quanto
                  para a construção das APIs no back-end).
                  <br />
                  - Interface: shadcn/ui para componentes de UI modernos e
                  responsivos.
                  <br />
                  - Persistência de Dados: PostgreSQL como banco de dados,
                  integrado via Prisma ORM.
                  <br /> - Infraestrutura: Docker para a conteinerização do
                  ambiente de desenvolvimento do banco de dados.
                </div>
              </div>
              <div></div>
            </Card>
            <Card className={`grid grid-cols-3 ${iosStile} px-5`}>
              <div></div>
              <div className="col-span-2 text-white">
                O Clube de Desconto da Prefeitura de Cariacica é um projeto Full
                Stack que desenvolvi integralmente, sendo responsável desde o
                front-end e back-end até a modelagem e configuração do banco de
                dados.
                <br /> O objetivo da plataforma é oferecer benefícios e
                descontos exclusivos para servidores públicos em lojas parceiras
                do município. O sistema conta também com um painel
                administrativo completo (Backoffice), permitindo o gerenciamento
                (cadastro, atualização e desativação) de parceiros e usuários.
                <br />
                <span className="font-bold">Stack Tecnológica utilizada:</span>
                <br />
                <div className="px-2">
                  - Framework: Next.js (utilizado tanto para o front-end quanto
                  para a construção das APIs no back-end).
                  <br />
                  - Interface: shadcn/ui para componentes de UI modernos e
                  responsivos.
                  <br />
                  - Persistência de Dados: PostgreSQL como banco de dados,
                  integrado via Prisma ORM.
                  <br /> - Infraestrutura: Docker para a conteinerização do
                  ambiente de desenvolvimento do banco de dados.
                </div>
              </div>
            </Card>
          </div>
        </section>
        <section id="contato" className="pt-10">
          <Divisor titulo="Contatos" />
          <div className="grid lg:grid-cols-3 grid-cols-1 gap-10">
            <Card className={`${iosStile} p-1.5`}>
              <div className="flex flex-col gap-5 px-10">
                <h1 className="pt-5 font-extrabold text-2xl text-[#8083FF]">
                  Contatos
                </h1>
                {/* mail */}
                <Link
                  href={`mailto:pedroarthurzp@gmail.com`}
                  className="text-indigo-500 hover:text-indigo-600"
                  title="Enviar E-mail"
                >
                  <div className="p-3 rounded-xl bg-[#8083FF]/10 hover:bg-[#6366f1]/20 transition-colors border border-[#8083FF] hover:border-[#6366f1] hover:scale-[1.03]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-slate-400 font-medium leading-none mb-1">
                          E-mail
                        </p>
                        <p className="text-sm font-semibold text-white truncate max-w-37.5 sm:max-w-50">
                          pedroarthurzp@gmail.com
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
                {/* telefone */}
                <Link
                  href={`tel:2799935072`}
                  className="text-indigo-500 hover:text-indigo-600"
                  title="Ligar"
                >
                  <div className="p-3 rounded-xl bg-[#8083FF]/10 hover:bg-[#6366f1]/20 transition-colors border border-[#8083FF] hover:border-[#6366f1] hover:scale-[1.03]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-black shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-slate-400 font-medium leading-none mb-1">
                          Telefone
                        </p>
                        <p className="text-sm font-semibold text-white truncate max-w-37.5 sm:max-w-50">
                          (27) 99935-0572
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
                {/* linkedin */}
                <Link
                  href={`https://www.linkedin.com/in/pedro-arthur-zuccolotto-pereira-056327310/`}
                  className="text-indigo-500 hover:text-indigo-600"
                  title="Enviar E-mail"
                >
                  <div className="p-3 rounded-xl bg-[#8083FF]/10 hover:bg-[#6366f1]/20 transition-colors border border-[#8083FF] hover:border-[#6366f1] hover:scale-[1.03]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-blue-600 shrink-0">
                        <FaLinkedin className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-slate-400 font-medium leading-none mb-1">
                          Linkedin
                        </p>
                        <p className="text-sm font-semibold text-white truncate max-w-37.5 sm:max-w-50">
                          Pedro Arthur Zuccolotto Pereira
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
                <div className="flex justify-center gap-4 py-5">
                  <Link href="https://github.com/PedroAZP">
                    <Button className={socialButtonClass}>
                      <FaGithub className="w-5! h-5!" />
                    </Button>
                  </Link>
                  <Link href="https://www.instagram.com/pedro.a.z.pereira/">
                    <Button className={socialButtonClass}>
                      <FaInstagram className="w-5! h-5!" />
                    </Button>
                  </Link>
                  <Link href="https://wa.me/5527999350572?text=Olá%20bom%20dia!%20Vim%20por%20meio%20do%20seu%20portifolio%20e%20gostaria%20de%20saber%20mais">
                    <Button className={socialButtonClass}>
                      <FaWhatsapp className="w-5! h-5!" />
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
            <Card className={`${iosStile} lg:col-span-2`}>
              <form onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 grid-cols-1 gap-10 px-10 text-white">
                  <div className="flex flex-col gap-1">
                    Nome Completo
                    <Input
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Pedro Arthur"
                      required
                      className="border border-[#8083FF]"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    Email
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="example@mail.com"
                      required
                      className="border border-[#8083FF]"
                    />
                  </div>
                  <div className="md:col-span-2 flex flex-col gap-1">
                    Nome do Projeto{" "}
                    <Input
                      value={formData.project}
                      onChange={(e) =>
                        setFormData({ ...formData, project: e.target.value })
                      }
                      placeholder="Recompensa Verde"
                      required
                      className="border border-[#8083FF]"
                    />
                  </div>
                  <div className="md:col-span-2 flex flex-col gap-1">
                    Mais Detalhes sobre o Projeto{" "}
                    <Textarea
                      value={formData.details}
                      onChange={(e) =>
                        setFormData({ ...formData, details: e.target.value })
                      }
                      placeholder="Estou com a ideia de um site de mapas realistas..."
                      required
                      className="border border-[#8083FF] min-h-[120px]"
                    />
                  </div>
                  <div>
                    <Button className="border border-[#8083FF] bg-[#6366f1]/40 hover:bg-[#6366f1]/80 p-5 cursor-pointer">
                      {loading ? "Enviando..." : "Enviar Mensagem"}
                    </Button>
                  </div>
                </div>
              </form>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
