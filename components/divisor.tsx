interface DivisorProps {
  titulo: string;
}
export default function Divisor({ titulo }: DivisorProps) {
  return (
    <div className="grid lg:grid-cols-7 md:grid-cols-3 items-center pb-12">
      <h1 className="flex gap-2 text-gray-300 text-2xl font-bold">
        <span className="md:hidden block">-</span>
        {titulo}
      </h1>
      <hr className="w-full lg:col-span-6 md:col-span-2 md:block hidden" />
    </div>
  );
}
