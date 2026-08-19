import type { Despesa, Categoria, TotalPorCategoria } from "./types";
import { salvarDespesas, carregarDespesas } from "./storage";

let despesas: Despesa[] = carregarDespesas();

export function obterDespesas(): Despesa[] {
  return despesas;
}

export function adicionarDespesa(
  titulo: string,
  valor: number,
  categoria: Categoria,
  mes: string
): Despesa {
  const id = gerarId();
  const novaDespesa: Despesa = {
    id,
    titulo,
    valor,
    categoria,
    mes,
  };
  despesas.push(novaDespesa);
  salvarDespesas(despesas);
  return novaDespesa;
}

export function removerDespesa(id: string): void {
  despesas = despesas.filter((d) => d.id !== id);
  salvarDespesas(despesas);
}

export function limparTodasAsDespesas(): void {
  despesas = [];
  salvarDespesas(despesas);
}

export function calcularTotalGeral(): number {
  return despesas.reduce((total, despesa) => total + despesa.valor, 0);
}

export function calcularTotalPorCategoria(): TotalPorCategoria {
  const categorias: Categoria[] = [
    "alimentação",
    "transporte",
    "saúde",
    "lazer",
    "outros",
  ];

  const totais: TotalPorCategoria = {} as TotalPorCategoria;

  categorias.forEach((categoria) => {
    totais[categoria] = despesas
      .filter((d) => d.categoria === categoria)
      .reduce((total, d) => total + d.valor, 0);
  });

  return totais;
}

function gerarId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}
