interface DivisorProps {
  titulo: string;
}
export default function Divisor({ titulo }: DivisorProps) {
  return (
    <div className="grid grid-cols-7 items-center pb-12">
      <h1 className="text-gray-300 text-2xl font-bold">{titulo}</h1>
      <hr className="w-full col-span-6" />
    </div>
  );
}
