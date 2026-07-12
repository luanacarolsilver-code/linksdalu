// Banco de dados de nomes brasileiros realistas para prova social
const names = [
    "Mariana Silva", "Lucas Souza", "Ana Julia G.", "Pedro Henrique", "Bruna Oliveira",
    "Gustavo M.", "Camila Costa", "Felipe Santos", "Juliana Ribeiro", "Rodrigo Alves",
    "Gabriela F.", "Matheus Rocha", "Amanda Lima", "Rafael N.", "Larissa Cardoso",
    "Thiago Melo", "Beatriz S.", "Leonardo Carvalho", "Letícia P.", "Gabriel Barbosa",
    "Isabela Gomes", "Daniel Fernandes", "Caroline", "Lucas Martins", "Sofia R.",
    "Enzo Gabriel", "Valentina", "Maria Eduarda", "João Pedro L.", "Yasmin Teixeira",
    "Vitor Hugo", "Manuela S.", "Alice Pinheiro", "Heitor", "Lorena",
    "Murilo Costa", "Laura M.", "Bernardo", "Luiza F.", "Arthur Santos",
    "Helena", "Lorenzo B.", "Clara", "Matheus", "Giovanna",
    "Guilherme O.", "Júlia", "Nicolas", "Rafaela C.", "Felipe"
];

// Paleta de cores pastéis para os avatares de iniciais
const avatarColors = [
    "#F5B7B1", "#D98880", "#F9E79F", "#A9DFBF", "#AED6F1", 
    "#D2B4DE", "#FADBD8", "#D5F5E3", "#FCF3CF", "#E8DAEF",
    "#D6EAF8", "#F5CBA7", "#EDBB99", "#E6B0AA", "#F7DC6F"
];

// URL oficial do Grupo do WhatsApp
const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/Gq7TocNidCvF32oZ8a3WSd?s=sw&p=i&ilr=1";

// Função para obter iniciais de um nome
function getInitials(name) {
    const parts = name.split(" ");
    if (parts.length >= 2) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
}

// Função para selecionar cor aleatória estável baseada no nome
function getColorForName(name) {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % avatarColors.length;
    return avatarColors[index];
}

// Função para gerar uma notificação
function showNotification() {
    const container = document.getElementById("notification-container");
    if (!container) return;

    // Selecionar nome aleatório
    const randomName = names[Math.floor(Math.random() * names.length)];
    const initials = getInitials(randomName);
    const avatarColor = getColorForName(randomName);

    // Criar elemento de notificação
    const toast = document.createElement("div");
    toast.className = "toast-notification";
    
    // Tornar o toast clicável para direcionar ao grupo (melhora conversão)
    toast.style.cursor = "pointer";
    toast.addEventListener("click", (e) => {
        // Se clicar no botão fechar, não redireciona
        if (e.target.closest(".toast-close")) return;

        // Dispara o evento de Lead no Meta Pixel (Facebook Ads)
        if (typeof fbq !== 'undefined') {
            fbq('track', 'Lead');
        }

        window.open(WHATSAPP_GROUP_URL, "_blank", "noopener,noreferrer");
    });

    toast.innerHTML = `
        <div class="toast-avatar-container">
            <div class="toast-avatar" style="background: ${avatarColor}; display: flex; align-items: center; justify-content: center; font-weight: bold; color: #3C2A21; font-size: 0.9rem; border-radius: 50%; height: 100%; width: 100%;">
                ${initials}
            </div>
            <div class="toast-status-dot"></div>
        </div>
        <div class="toast-details">
            <span class="toast-name">${randomName}</span>
            <span class="toast-message">entrou no grupo de achadinhos</span>
            <span class="toast-time">agora mesmo</span>
        </div>
        <button class="toast-close" aria-label="Fechar notificação">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
        </button>
    `;

    // Botão de fechar notificação
    const closeBtn = toast.querySelector(".toast-close");
    closeBtn.addEventListener("click", () => {
        dismissToast(toast);
    });

    // Adicionar ao container
    container.appendChild(toast);

    // Remover automaticamente após 4.5 segundos
    setTimeout(() => {
        dismissToast(toast);
    }, 4500);
}

// Função para descartar notificação com animação
function dismissToast(toast) {
    if (toast.classList.contains("hide")) return;
    toast.classList.add("hide");
    
    // Remover do DOM após animação acabar
    toast.addEventListener("animationend", (e) => {
        if (e.animationName === "toast-out") {
            toast.remove();
        }
    });
}

// Inicializar ciclo de notificações
function initNotifications() {
    // Primeira notificação aparece após 3 segundos
    setTimeout(() => {
        showNotification();
        
        // Loop com intervalos aleatórios entre 6 e 12 segundos
        const runLoop = () => {
            const nextDelay = Math.random() * (12000 - 6000) + 6000;
            setTimeout(() => {
                showNotification();
                runLoop();
            }, nextDelay);
        };
        
        runLoop();
    }, 3000);
}

// Iniciar quando o DOM estiver pronto
document.addEventListener("DOMContentLoaded", () => {
    initNotifications();

    // Rastreamento para o clique no botão principal (Meta Pixel Lead Event)
    const btnGroup = document.getElementById("btn-group-whats");
    if (btnGroup) {
        btnGroup.addEventListener("click", () => {
            console.log("Usuário clicou no botão principal para entrar no grupo.");
            
            // Dispara o evento de Lead no Meta Pixel (Facebook Ads)
            if (typeof fbq !== 'undefined') {
                fbq('track', 'Lead');
            }
        });
    }
});
