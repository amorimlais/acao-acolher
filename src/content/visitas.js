// Visitas divulgadas na agenda. Nunca informe o endereço ou o nome da casa de acolhimento.
// Visitas com data passada deixam de aparecer sozinhas.
//
// Modelo:
// {
//   data: '2027-01-30',          // ano-mês-dia
//   horario: '14h',              // opcional
//   titulo: 'Visita quinzenal',
//   descricao: 'Brincadeiras, lanche e conversa.',
//   status: 'abertas',           // opcional: 'a-confirmar', 'abertas', 'em-breve' ou 'cancelada'
//   tema: 'natal',               // opcional: mostra a árvore de Natal
// }
const visitas = [
  {
    data: '2026-12-22',
    titulo: 'Visita especial de Natal',
    descricao: 'Vamos levar carinho, alegria e muitos sorrisos!',
    status: 'a-confirmar',
    tema: 'natal',
  },
]

export function proximasVisitas(hoje = new Date()) {
  const dia = [
    hoje.getFullYear(),
    String(hoje.getMonth() + 1).padStart(2, '0'),
    String(hoje.getDate()).padStart(2, '0'),
  ].join('-')
  return visitas
    .filter((visita) => visita.data >= dia)
    .sort((a, b) => a.data.localeCompare(b.data))
}
