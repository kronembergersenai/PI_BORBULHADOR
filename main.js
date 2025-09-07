// Troca de abas
document.querySelectorAll('.tab-btn').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    button.classList.add('active');
    document.getElementById(button.dataset.tab).classList.add('active');
  });
});

// Função para simular download de arquivos
function downloadFile(filename) {
  let content = '';
  if (filename === 'historico.csv') {
    content = 'Data,Nivel (cm)\n2025-09-07,120\n2025-09-08,118\n2025-09-09,121\n';
  } else if (filename === 'relatorio.pdf') {
    // Para PDF real, usar back-end; aqui simulando
    content = 'Projeto Integrador: Borbulhador - Relatório Resumido';
  }
  const blob = new Blob([content], { type: filename.endsWith('.csv') ? 'text/csv' : 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
