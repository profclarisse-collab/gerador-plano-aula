let currentData = null;

// Alternar entre seções
function showSection(id) {
    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

// Carregamento dinâmico dos arquivos JSON baseados na série 
document.getElementById('select-serie').addEventListener('change', async (e) => {
    const serie = e.target.value;
    if (!serie) return;
    
    try {
        const response = await fetch(`./data/plano${serie}.json`);
        currentData = await response.json();
        
        const bimestreSelect = document.getElementById('select-bimestre');
        bimestreSelect.innerHTML = '<option value="">Selecione o Bimestre</option>';
        currentData.bimestres.forEach((b, idx) => {
            bimestreSelect.innerHTML += `<option value="${idx}">${b.bimestre}</option>`;
        });
        bimestreSelect.disabled = false;
        updateProgress(25);
    } catch (err) {
        console.error("Erro ao carregar dados:", err);
    }
});

// Lógica de cascata para Unidades e Objetos
document.getElementById('select-bimestre').addEventListener('change', (e) => {
    const bimIdx = e.target.value;
    const unidadeSelect = document.getElementById('select-unidade');
    unidadeSelect.innerHTML = '<option value="">Unidade Temática</option>';
    
    currentData.bimestres[bimIdx].unidades.forEach((u, idx) => {
        unidadeSelect.innerHTML += `<option value="${idx}">${u.nome}</option>`;
    });
    unidadeSelect.disabled = false;
    updateProgress(50);
});

// Gerar Plano e Salvar no LocalStorage
document.getElementById('plan-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const plano = {
        id: Date.now(),
        serie: document.getElementById('select-serie').value,
        dataCriacao: new Date().toLocaleDateString(),
        // ... capturar outros campos
    };
    
    let historico = JSON.parse(localStorage.getItem('planos') || '[]');
    historico.push(plano);
    localStorage.setItem('planos', JSON.stringify(historico));
    
    alert("Plano gerado com sucesso! Verifique o Histórico.");
});

function updateProgress(val) {
    document.getElementById('progress').style.width = val + '%';
}

// Dark Mode Toggle
document.getElementById('theme-toggle').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});