import './style.css'
import {
  obterDespesas,
  adicionarDespesa,
  removerDespesa,
  limparTodasAsDespesas,
  calcularTotalGeral,
  calcularTotalPorCategoria,
} from './despesas'
import type { Categoria } from './types'

// Elementos do DOM
const formDespesa = document.querySelector<HTMLFormElement>('#formDespesa')!
const inputTitulo = document.querySelector<HTMLInputElement>('#titulo')!
const inputValor = document.querySelector<HTMLInputElement>('#valor')!
const inputCategoria = document.querySelector<HTMLSelectElement>('#categoria')!
const inputMes = document.querySelector<HTMLInputElement>('#mes')!
const despesasContainer = document.querySelector<HTMLDivElement>('#despesasContainer')!
const totalGeralElement = document.querySelector<HTMLParagraphElement>('#totalGeral')!
const mesAtualElement = document.querySelector<HTMLSpanElement>('#mesAtual')!
const btnLimparTudo = document.querySelector<HTMLButtonElement>('#btnLimparTudo')!

// Nomes dos meses
const nomesMeses = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
]

/**
 * Formata um número como moeda brasileira
 */
function formatarMoeda(valor: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor)
}

/**
 * Extrai o nome do mês a partir da string ISO (YYYY-MM)
 */
function extrairNomeMes(mesISO: string): string {
  const [ano, mes] = mesISO.split('-')
  const mesNum = parseInt(mes) - 1
  return `${nomesMeses[mesNum]} de ${ano}`
}

/**
 * Atualiza a exibição do mês atual
 */
function atualizarMesDisplay(): void {
  if (inputMes.value) {
    const nomeMes = extrairNomeMes(inputMes.value)
    mesAtualElement.textContent = `Mês: ${nomeMes}`
  }
}

/**
 * Atualiza o total geral
 */
function atualizarTotalGeral(): void {
  const totalGeral = calcularTotalGeral()
  totalGeralElement.textContent = formatarMoeda(totalGeral)
}

/**
 * Atualiza os totais por categoria na sidebar
 */
function atualizarTotalsPorCategoria(): void {
  const totaisPorCategoria = calcularTotalPorCategoria()
  
  Object.entries(totaisPorCategoria).forEach(([categoria, total]) => {
    const element = document.querySelector<HTMLSpanElement>(`[data-categoria="${categoria}"]`)
    if (element) {
      element.textContent = formatarMoeda(total)
    }
  })
}

/**
 * Renderiza o item de despesa
 */
function criarItemDespesa(despesa: ReturnType<typeof obterDespesas>[0]): HTMLDivElement {
  const div = document.createElement('div')
  div.className = 'despesa-item'
  div.dataset.id = despesa.id
  
  div.innerHTML = `
    <div class="despesa-info">
      <div class="despesa-titulo">${despesa.titulo}</div>
      <span class="despesa-categoria">${despesa.categoria}</span>
    </div>
    <div class="despesa-valor">${formatarMoeda(despesa.valor)}</div>
    <div class="despesa-acoes">
      <button class="btn-remover" data-id="${despesa.id}">Remover</button>
    </div>
  `
  
  return div
}

/**
 * Renderiza a lista de despesas
 */
function renderizarDespesas(): void {
  const despesas = obterDespesas()
  
  despesasContainer.innerHTML = ''
  
  if (despesas.length === 0) {
    despesasContainer.innerHTML = '<p class="mensagem-vazia">Nenhuma despesa cadastrada.</p>'
    return
  }
  
  despesas.forEach((despesa) => {
    const itemElement = criarItemDespesa(despesa)
    despesasContainer.appendChild(itemElement)
    
    const btnRemover = itemElement.querySelector<HTMLButtonElement>('.btn-remover')
    if (btnRemover) {
      btnRemover.addEventListener('click', () => {
        removerDespesa(despesa.id)
        renderizarDespesas()
        atualizarTotalGeral()
        atualizarTotalsPorCategoria()
      })
    }
  })
}

/**
 * Valida o formulário
 */
function validarFormulario(): boolean {
  if (!inputTitulo.value.trim()) {
    alert('Por favor, preencha o título.')
    return false
  }
  
  const valor = parseFloat(inputValor.value)
  if (isNaN(valor) || valor <= 0) {
    alert('Por favor, insira um valor maior que zero.')
    return false
  }
  
  if (!inputCategoria.value) {
    alert('Por favor, selecione uma categoria.')
    return false
  }
  
  if (!inputMes.value) {
    alert('Por favor, selecione um mês.')
    return false
  }
  
  return true
}

/**
 * Inicializa a aplicação
 */
function inicializar(): void {
  // Define o mês atual no input (YYYY-MM)
  const hoje = new Date()
  const mesAtual = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}`
  inputMes.value = mesAtual
  atualizarMesDisplay()
  
  // Renderiza dados iniciais
  renderizarDespesas()
  atualizarTotalGeral()
  atualizarTotalsPorCategoria()
  
  // Event listeners
  inputMes.addEventListener('change', atualizarMesDisplay)
  
  formDespesa.addEventListener('submit', (e) => {
    e.preventDefault()
    
    if (!validarFormulario()) {
      return
    }
    
    const titulo = inputTitulo.value.trim()
    const valor = parseFloat(inputValor.value)
    const categoria = inputCategoria.value as Categoria
    const mes = inputMes.value
    
    adicionarDespesa(titulo, valor, categoria, mes)
    
    // Limpa o formulário
    formDespesa.reset()
    
    // Redefine o mês para o atual
    inputMes.value = mesAtual
    atualizarMesDisplay()
    
    // Atualiza a interface
    renderizarDespesas()
    atualizarTotalGeral()
    atualizarTotalsPorCategoria()
    
    // Foca no campo de título
    inputTitulo.focus()
  })
  
  btnLimparTudo.addEventListener('click', () => {
    if (obterDespesas().length === 0) {
      alert('Não há despesas para limpar.')
      return
    }
    
    const confirmacao = confirm(
      'Tem certeza que deseja remover todas as despesas? Esta ação não pode ser desfeita.'
    )
    
    if (confirmacao) {
      limparTodasAsDespesas()
      renderizarDespesas()
      atualizarTotalGeral()
      atualizarTotalsPorCategoria()
    }
  })
}

// Inicia a aplicação quando o DOM está pronto
document.addEventListener('DOMContentLoaded', inicializar)
