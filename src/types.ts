export type Categoria =
  | "alimentação"
  | "transporte"
  | "saúde"
  | "lazer"
  | "outros";

export type Despesa = {
  id: string;
  titulo: string;
  valor: number;
  categoria: Categoria;
  mes: string;
};

export type TotalPorCategoria = {
  [key in Categoria]: number;
};
