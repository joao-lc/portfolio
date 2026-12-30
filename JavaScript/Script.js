// Atualiza o ano no rodapé
const yearEl = document.getElementById('current-year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

// 1. Lente do Recrutador (Filtro de Perfil)
const filterButtons = document.querySelectorAll('.filter-btn');
const filterableItems = document.querySelectorAll('[data-tags]');
const pitchBox = document.getElementById('dynamic-pitch');

const pitches = {
    all: "<strong>Perfil Integrado:</strong> Engenheiro de Computação e pós-graduando em Desenvolvimento Full Stack, Cloud Computing e Ciência de Dados, unindo experiência prática em QA (Compass UOL) e docência técnica (IDEP / C.E.J.O.).",
    dev: "<strong>Foco em Dev Web &amp; Dados:</strong> Bacharel em Engenharia de Computação cursando pós-graduação na Gran Faculdade (Full Stack, Cloud Computing e Ciência de Dados). Base em HTML5, CSS3, JavaScript, PHP, SQL e Git.",
    qa: "<strong>Foco em Qualidade de Software (QA):</strong> Experiência prática na Compass UOL com testes funcionais e automatizados (JUnit), Smoke Tests, Jira e metodologias ágeis (Scrum/Kanban).",
    edu: "<strong>Foco em Docência &amp; Gestão:</strong> Instrutor no IDEP e proprietário do C.E.J.O. desde 2020, com comunicação clara, atendimento direto, Excel e resolução prática de problemas."
};

filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const selected = btn.getAttribute('data-filter');
        if (pitchBox && pitches[selected]) {
            pitchBox.innerHTML = pitches[selected];
        }

        filterableItems.forEach((item) => {
            const tags = item.getAttribute('data-tags').split(' ');
            if (selected === 'all') {
                item.classList.remove('highlighted', 'dimmed');
            } else if (tags.includes(selected)) {
                item.classList.add('highlighted');
                item.classList.remove('dimmed');
            } else {
                item.classList.add('dimmed');
                item.classList.remove('highlighted');
            }
        });
    });
});

// 2. Terminal Interativo (CLI)
const terminalInput = document.getElementById('terminal-input');
const terminalOutput = document.getElementById('terminal-output');

const commands = {
    help: "Comandos disponíveis:<br>• <span class='cmd-text'>sobre</span> - Resumo profissional<br>• <span class='cmd-text'>formacao</span> - Graduação e pós-graduações<br>• <span class='cmd-text'>stack</span> - Linguagens e ferramentas<br>• <span class='cmd-text'>qa</span> - Experiência na Compass UOL<br>• <span class='cmd-text'>contato</span> - WhatsApp, e-mail e links",
    sobre: "João Augusto Oliveira Lacerda. Bacharel em Engenharia de Computação (UNINTER, 2026), pós-graduando na Gran Faculdade, com experiência em QA e docência técnica.",
    formacao: "Pós em andamento (Gran Faculdade): Full Stack &amp; Cloud Computing | Ciência de Dados.<br>Graduação: Engenharia de Computação — UNINTER (concluído em jan/2026, colação em fev/2026).",
    stack: "Web &amp; Programação: HTML5, CSS3, JavaScript, PHP, SQL/MySQL.<br>QA &amp; Ferramentas: JUnit, Jira, Git, GitHub/GitLab, Scrum/Kanban.",
    qa: "Compass UOL (2024): testes funcionais, exploratórios e automatizados (JUnit) e gestão de bugs no Jira.",
    contato: "WhatsApp: (69) 99391-6168 | E-mail: lacerdajoao@proton.me | GitHub: github.com/joao-lc | Local: Ji-Paraná, RO."
};

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function appendTerminal(html) {
    if (!terminalOutput) return;
    const div = document.createElement('div');
    div.className = 'terminal-line';
    div.innerHTML = html;
    terminalOutput.appendChild(div);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

function runCmd(cmdRaw) {
    const cmd = cmdRaw.trim().toLowerCase();
    if (!cmd) return;

    appendTerminal(`<span class="prompt">recrutador@rh:~$</span> ${escapeHtml(cmdRaw)}`);

    if (cmd === 'clear') {
        if (terminalOutput) terminalOutput.innerHTML = '';
        return;
    }

    if (commands[cmd]) {
        appendTerminal(commands[cmd]);
    } else {
        appendTerminal(`Comando '${escapeHtml(cmd)}' não encontrado. Digite <span class="cmd-text">help</span> para ver as opções.`);
    }
}

if (terminalInput) {
    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            runCmd(terminalInput.value);
            terminalInput.value = '';
        }
    });
}

// 3.  Detalhes dos Projetos
const projectDetails = {
    pneumonia: {
        cat: "TCC · Inteligência Artificial & Visão Computacional",
        title: "Diagnóstico de Pneumonia por Raio-X",
        body: "Trabalho de Conclusão de Curso em Engenharia de Computação focado em pré-processamento e classificação de radiografias torácicas usando Redes Neurais Convolucionais (CNNs) para diferenciar quadros Normais, Pneumonia Viral e Pneumonia Bacteriana.",
        highlights: "<strong>Stack:</strong> Python, TensorFlow/Keras, processamento de imagens e avaliação de métricas.",
        link: "https://gitlab.com/joao.lc/diagnostico-de-doencas-pulmonares-com-machine-learning",
        linkText: "Ver repositório no GitLab"
    },
        carrinho: {
        cat: "Desenvolvimento Web Interativo & JavaScript",
        title: "Carrinho de Compras Interativo",
        body: "Aplicação web que simula o fluxo de adição de produtos em um carrinho de compras, realizando o cálculo automático de subtotais e do valor total geral.",
        highlights: "<strong>Stack:</strong> HTML5, CSS3, JavaScript e lógica de manipulação do DOM.",
        link: "https://github.com/joao-lc/projeto_lojas/tree/main/carrinho-compras",
        linkText: "Ver repositório no GitHub"
    }
};

const modalEl = document.getElementById('project-modal');

function openModal(key) {
    const data = projectDetails[key];
    if (!data || !modalEl) return;

    document.getElementById('modal-category').textContent = data.cat;
    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-body').textContent = data.body;
    document.getElementById('modal-highlights').innerHTML = data.highlights;

    const modalLink = document.getElementById('modal-link');
    modalLink.href = data.link;
    modalLink.textContent = data.linkText;

    modalEl.classList.add('open');
}

function closeModal() {
    if (modalEl) modalEl.classList.remove('open');
}

function closeModalOnBg(e) {
    if (e.target.id === 'project-modal') closeModal();
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalEl && modalEl.classList.contains('open')) {
        closeModal();
    }
});

// 4. Copiar E-mail com Toast
async function copyEmail() {
    const email = 'lacerdajoao@proton.me';
    const toast = document.getElementById('copy-toast');
    try {
        await navigator.clipboard.writeText(email);
        if (toast) toast.textContent = `E-mail ${email} copiado!`;
    } catch {
        if (toast) toast.textContent = `Copie manualmente: ${email}`;
    }
    if (toast) {
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    }
}