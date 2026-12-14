export function Etiqueta({ texto, cor }: { texto: string; cor: string }) {
  return (
    <span
      className={`whitespace-nowrap rounded-full border border-current px-2.5 py-0.5 text-xs ${cor}`}
    >
      {texto}
    </span>
  );
}
