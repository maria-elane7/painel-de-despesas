import type { Despesa } from "./types";

const STORAGE_KEY = "despesas";

export function salvarDespesas(despesas: Despesa[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(despesas));
}

export function carregarDespesas(): Despesa[] {
  const dados = localStorage.getItem(STORAGE_KEY);
  return dados ? JSON.parse(dados) : [];
}

export function limparStorage(): void {
  localStorage.removeItem(STORAGE_KEY);
}
