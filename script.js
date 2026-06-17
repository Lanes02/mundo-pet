/* ============================================================
   Mundo Pet - Fase 2 - JavaScript
   Funções temporais (relógio, saudação, status aberto/fechado)
   e validações dos formulários de cadastro e agendamento.
   Autor: Willian Lanes - PUCRS Online
   ============================================================ */

'use strict';

// Horário de funcionamento: segunda a sábado, das 9h às 19h.
const ABRE = 9;      // 9h
const FECHA = 19;    // 19h

/* Retorna uma saudação conforme a hora do dia (função temporal). */
function saudacao(hora) {
  if (hora < 12) return 'Bom dia';
  if (hora < 18) return 'Boa tarde';
  return 'Boa noite';
}

/* Diz se o petshop está aberto agora (seg-sáb, 9h-19h). */
function estaAberto(data) {
  const dia = data.getDay();        // 0 = domingo, 6 = sábado
  const hora = data.getHours();
  const diaUtil = dia >= 1 && dia <= 6;
  return diaUtil && hora >= ABRE && hora < FECHA;
}

/* Atualiza a barra de status com relógio, saudação e aberto/fechado. */
function atualizarBarraStatus() {
  const barra = document.getElementById('barra-status');
  if (!barra) return;
  const agora = new Date();
  const hh = String(agora.getHours()).padStart(2, '0');
  const mm = String(agora.getMinutes()).padStart(2, '0');
  const ss = String(agora.getSeconds()).padStart(2, '0');
  const aberto = estaAberto(agora);
  const situacao = aberto
    ? '🟢 Aberto agora'
    : '🔴 Fechado (seg a sáb, das 9h às 19h)';
  barra.textContent = `${saudacao(agora.getHours())}! Agora são ${hh}:${mm}:${ss} — ${situacao}`;
}

/* Validação do formulário de CADASTRO (cliente + pet). */
function validarCadastro(evento) {
  const form = evento.target;
  if (!form.checkValidity()) {
    evento.preventDefault();
    evento.stopPropagation();
    form.classList.add('was-validated');
    return;
  }
  evento.preventDefault(); // nesta fase não há back-end: apenas confirmamos
  const nome = document.getElementById('nome').value;
  const pet = document.getElementById('pet_nome').value;
  const msg = document.getElementById('msg-cadastro');
  msg.className = 'alert alert-success mt-3';
  msg.textContent = `Cadastro realizado com sucesso! Cliente: ${nome} — Pet: ${pet}.`;
  msg.focus();
  form.reset();
  form.classList.remove('was-validated');
}

/* Mostra/oculta o endereço de coleta conforme o método (tele-busca/entrega). */
function alternarEndereco() {
  const metodo = document.querySelector('input[name="metodo"]:checked');
  const bloco = document.getElementById('bloco-endereco');
  if (!bloco) return;
  bloco.style.display = (metodo && metodo.value === 'tele-busca') ? 'block' : 'none';
}

/* Validação do AGENDAMENTO (serviço + método + data/hora futura). */
function validarAgendamento(evento) {
  const form = evento.target;
  evento.preventDefault();
  if (!form.checkValidity()) {
    evento.stopPropagation();
    form.classList.add('was-validated');
    return;
  }
  const servico = document.querySelector('input[name="servico"]:checked').value;
  const metodo = document.querySelector('input[name="metodo"]:checked').value;
  const data = document.getElementById('data').value;
  const hora = document.getElementById('hora').value;

  // valida se a data/hora é futura
  const quando = new Date(`${data}T${hora}`);
  const msg = document.getElementById('msg-agendamento');
  if (quando <= new Date()) {
    msg.className = 'alert alert-danger mt-3';
    msg.textContent = 'Escolha uma data e horário futuros para o agendamento.';
    return;
  }
  msg.className = 'alert alert-success mt-3';
  msg.textContent = `Agendamento confirmado: ${servico} (${metodo}) em ${data.split('-').reverse().join('/')} às ${hora}.`;
  msg.focus();
  form.classList.remove('was-validated');
}

/* Inicialização ao carregar a página. */
document.addEventListener('DOMContentLoaded', function () {
  // relógio/status a cada segundo
  atualizarBarraStatus();
  setInterval(atualizarBarraStatus, 1000);

  // ano dinâmico no rodapé
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  // formulário de cadastro
  const formCad = document.getElementById('form-cadastro');
  if (formCad) formCad.addEventListener('submit', validarCadastro);

  // formulário de agendamento
  const formAge = document.getElementById('form-agendamento');
  if (formAge) {
    formAge.addEventListener('submit', validarAgendamento);
    document.querySelectorAll('input[name="metodo"]').forEach(function (r) {
      r.addEventListener('change', alternarEndereco);
    });
    alternarEndereco();
    // impede datas passadas no seletor de calendário
    const dataInput = document.getElementById('data');
    if (dataInput) dataInput.min = new Date().toISOString().split('T')[0];
  }
});
