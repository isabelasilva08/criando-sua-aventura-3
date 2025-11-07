// script.js - Versão Aprimorada
const avanca = document.querySelectorAll('.btn-proximo');
const progresso = document.getElementById('progresso');
const totalPassos = 12; // Total de passos na aventura

// Efeito sonoro (opcional)
function playClickSound() {
    // Criar um som de clique simples
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

// Atualizar barra de progresso
function atualizarProgresso(passoAtual) {
    if (progresso) {
        const porcentagem = (passoAtual / totalPassos) * 100;
        progresso.style.width = porcentagem + '%';
    }
}

// Salvar progresso no localStorage
function salvarProgresso(passoAtual) {
    if (typeof(Storage) !== "undefined") {
        localStorage.setItem('aventuraVirginiaProgresso', passoAtual);
    }
}

// Carregar progresso salvo
function carregarProgresso() {
    if (typeof(Storage) !== "undefined") {
        const progressoSalvo = localStorage.getItem('aventuraVirginiaProgresso');
        return progressoSalvo ? parseInt(progressoSalvo) : 0;
    }
    return 0;
}

// Animação de transição entre passos
function transicaoPassos(passoAtual, proximoPasso) {
    // Efeito de fade out no passo atual
    passoAtual.style.opacity = '0';
    passoAtual.style.transform = 'translateY(-20px)';
    
    setTimeout(() => {
        passoAtual.classList.remove('ativo');
        
        // Mostrar próximo passo
        proximoPasso.classList.add('ativo');
        proximoPasso.style.opacity = '0';
        proximoPasso.style.transform = 'translateY(20px)';
        
        // Forçar reflow para garantir que a transição funcione
        void proximoPasso.offsetWidth;
        
        // Efeito de fade in no próximo passo
        proximoPasso.style.opacity = '1';
        proximoPasso.style.transform = 'translateY(0)';
        
        // Rolar para o topo do passo
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }, 300);
}

// Inicializar a aventura
function inicializarAventura() {
    const progressoSalvo = carregarProgresso();
    
    if (progressoSalvo > 0) {
        // Se há progresso salvo, perguntar se quer continuar
        if (confirm('Encontramos um progresso salvo. Deseja continuar de onde parou?')) {
            const passoAtual = document.querySelector('.ativo');
            const proximoPasso = document.getElementById('passo-' + progressoSalvo);
            
            if (passoAtual && proximoPasso) {
                transicaoPassos(passoAtual, proximoPasso);
                atualizarProgresso(progressoSalvo);
            }
        } else {
            // Limpar progresso salvo se não quiser continuar
            localStorage.removeItem('aventuraVirginiaProgresso');
        }
    }
}

// Adicionar eventos aos botões
avanca.forEach(button => {
    button.addEventListener('click', function() {
        // Efeito de clique
        playClickSound();
        
        const atual = document.querySelector('.ativo');
        const proximoPassoId = 'passo-' + this.getAttribute('data-proximo');
        const proximoPasso = document.getElementById(proximoPassoId);
        
        if (atual && proximoPasso) {
            // Atualizar progresso
            const passoNumero = parseInt(this.getAttribute('data-proximo'));
            atualizarProgresso(passoNumero);
            salvarProgresso(passoNumero);
            
            // Transição entre passos
            transicaoPassos(atual, proximoPasso);
        }
    });
});

// Adicionar barra de progresso ao HTML se não existir
document.addEventListener('DOMContentLoaded', function() {
    const mainElement = document.querySelector('main');
    
    // Verificar se a barra de progresso já existe
    if (!document.querySelector('.progress-container')) {
        const progressContainer = document.createElement('div');
        progressContainer.className = 'progress-container';
        progressContainer.innerHTML = `
            <div class="progress-bar">
                <div class="progress" id="progresso"></div>
            </div>
        `;
        
        // Inserir no início do main
        if (mainElement.firstChild) {
            mainElement.insertBefore(progressContainer, mainElement.firstChild);
        } else {
            mainElement.appendChild(progressContainer);
        }
    }
    
    // Adicionar indicadores de localização aos passos
    const passos = document.querySelectorAll('.passo');
    const localizacoes = [
        "Sótão da casa de família • Virgínia",
        "Williamsburg Colonial",
        "Richmond • Capital Moderna",
        "Capitólio de Williamsburg",
        "Casa do Governador • Williamsburg",
        "Museu de Belas Artes • Richmond",
        "Cemitério de Hollywood • Richmond",
        "Blue Ridge Mountains",
        "Cavernas de Luray",
        "Peaks of Otter",
        "Tesouro Colonial Encontrado!",
        "Retornando às Blue Ridge Mountains"
    ];
    
    passos.forEach((passo, index) => {
        if (index < localizacoes.length && !passo.querySelector('.location-indicator')) {
            const locationIndicator = document.createElement('div');
            locationIndicator.className = 'location-indicator';
            locationIndicator.textContent = localizacoes[index];
            
            if (passo.firstChild) {
                passo.insertBefore(locationIndicator, passo.firstChild);
            } else {
                passo.appendChild(locationIndicator);
            }
        }
    });
    
    // Adicionar mensagem final ao último passo
    const ultimoPasso = document.getElementById('passo-10');
    if (ultimoPasso && !ultimoPasso.querySelector('.final-message')) {
        const finalMessage = document.createElement('div');
        finalMessage.className = 'final-message';
        finalMessage.textContent = 'Parabéns! Você desvendou o mistério e encontrou o tesouro colonial da Virgínia!';
        ultimoPasso.appendChild(finalMessage);
    }
    
    // Inicializar a aventura
    inicializarAventura();
});

// Adicionar funcionalidade de teclado
document.addEventListener('keydown', function(event) {
    // Permitir navegação com Enter/Space nos botões focados
    if ((event.key === 'Enter' || event.key === ' ') && document.activeElement.classList.contains('btn-proximo')) {
        event.preventDefault();
        document.activeElement.click();
    }
});