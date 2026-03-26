const pageTitles = {
  dashboard: {
    title: "Dashboard",
    subtitle: "Visão geral inteligente da operação do escritório"
  },
  clients: {
    title: "Clientes",
    subtitle: "Status operacional, regime tributário e risco por cliente"
  },
  tasks: {
    title: "Tarefas",
    subtitle: "Controle visual de execução, revisão e conclusão"
  },
  pending: {
    title: "Pendências",
    subtitle: "Tudo o que está travando o fluxo do escritório"
  },
  knowledge: {
    title: "Biblioteca Operacional",
    subtitle: "SOPs, procedimentos e memória técnica centralizada"
  },
  copilot: {
    title: "Copiloto IA",
    subtitle: "Assistente interno para orientar a equipe"
  }
};

const navButtons = document.querySelectorAll(".nav-item");
const screens = document.querySelectorAll(".screen");
const pageTitle = document.getElementById("page-title");
const pageSubtitle = document.getElementById("page-subtitle");

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.screen;

    navButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    screens.forEach((screen) => screen.classList.remove("active"));
    document.getElementById(`screen-${target}`).classList.add("active");

    pageTitle.textContent = pageTitles[target].title;
    pageSubtitle.textContent = pageTitles[target].subtitle;
  });
});

const chatBox = document.getElementById("chatBox");
const copilotInput = document.getElementById("copilotInput");
const sendCopilot = document.getElementById("sendCopilot");
const suggestionChips = document.querySelectorAll(".suggestion-chip");

function answerCopilot(question) {
  const normalized = question.toLowerCase();

  if (normalized.includes("alpha medical") || normalized.includes("pendências")) {
    return "A Alpha Medical possui pendência crítica de extrato bancário da competência 02/2026. A recomendação é cobrar o documento, manter a tarefa bloqueada e sinalizar risco alto no fechamento.";
  }

  if (normalized.includes("checklist") || normalized.includes("fechamento mensal")) {
    return "O checklist base de fechamento mensal deve incluir extratos, notas fiscais, conferência de impostos, validação de folha, pró-labore, obrigações acessórias e revisão final.";
  }

  if (normalized.includes("pró-labore") || normalized.includes("pro labore")) {
    return "A resposta padrão interna sobre pró-labore pode ficar salva na Biblioteca Operacional para reutilização pela equipe, mantendo uniformidade na comunicação.";
  }

  return "Como protótipo, eu ainda estou simulando respostas. Na versão real, o Copiloto IA buscará a resposta na base interna do escritório, por cliente, setor e procedimento.";
}

function appendBubble(text, type) {
  const bubble = document.createElement("div");
  bubble.className = `bubble ${type}`;
  bubble.textContent = text;
  chatBox.appendChild(bubble);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage(text) {
  if (!text.trim()) return;
  appendBubble(text, "user");

  const response = answerCopilot(text);
  setTimeout(() => appendBubble(response, "bot"), 300);
}

sendCopilot.addEventListener("click", () => {
  const text = copilotInput.value;
  sendMessage(text);
  copilotInput.value = "";
});

copilotInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const text = copilotInput.value;
    sendMessage(text);
    copilotInput.value = "";
  }
});

suggestionChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const text = chip.textContent;
    sendMessage(text);
  });
});
