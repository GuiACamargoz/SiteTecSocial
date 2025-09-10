document.addEventListener('DOMContentLoaded', () => {
    // Inicializar Feather Icons
    try {
        feather.replace();
    } catch (e) {
        console.error('Feather Icons failed to load.', e);
    }

    // Prepara elementos para animação
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => {
        el.classList.add('fade-in-prepare');
        el.classList.remove('fade-in');
    });

    // Animação de Fade-in ao rolar
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.fade-in-prepare').forEach(el => {
        observer.observe(el);
    });


    // Menu Responsivo
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');
            
            const menuIcon = hamburger.querySelector('i');
            if (navLinks.classList.contains('nav-active')) {
                menuIcon.setAttribute('data-feather', 'x');
            } else {
                menuIcon.setAttribute('data-feather', 'menu');
            }
            try {
                feather.replace();
            } catch (e) {
                console.error('Feather Icons failed to re-render.', e);
            }
        });
    }

    // --- LÓGICA DA CALCULADORA ---
    const calcularBtn = document.getElementById('calcularBtn');
    const valorContaInput = document.getElementById('valorConta');
    const resultadoSpan = document.getElementById('resultado');

    // Verifica se os três elementos da calculadora existem na página
    if (calcularBtn && valorContaInput && resultadoSpan) {
        
        function realizarCalculo() {
            // Passo 1: Fornecer feedback visual imediato de que o clique funcionou.
            resultadoSpan.textContent = 'Calculando...';

            // Passo 2: Pegar o valor do input, substituindo vírgula por ponto.
            const valorString = valorContaInput.value.replace(',', '.');
            
            // Passo 3: Converter o texto para um número.
            const valorConta = parseFloat(valorString);

            // Passo 4: Verificar se o valor é um número válido e positivo.
            if (!isNaN(valorConta) && valorConta > 0) {
                // Lógica do cálculo
                const gastoChuveiroMensal = valorConta * 0.35;
                const economiaMensal = gastoChuveiroMensal * 0.80;
                const economiaAnual = economiaMensal * 12;

                // Exibe o resultado formatado como moeda (BRL)
                resultadoSpan.textContent = economiaAnual.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
            } else {
                // Se o valor for inválido, exibe R$ 0,00
                resultadoSpan.textContent = 'R$ 0,00';
            }
        }

        // Adiciona o "ouvinte" de evento de clique ao botão.
        // Isso garante que a função `realizarCalculo` seja chamada sempre que o botão for clicado.
        calcularBtn.addEventListener('click', realizarCalculo);

    } else {
        // Se um dos IDs estiver errado no HTML, esta mensagem aparecerá no console do navegador.
        console.error('ERRO: Um ou mais elementos da calculadora não foram encontrados. Verifique os IDs no HTML: "calcularBtn", "valorConta", "resultado".');
    }
});
