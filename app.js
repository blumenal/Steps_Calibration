// =============================================
// SLIDESHOW DE IMAGENS NO TOPO
// =============================================

class ImageSlideshow {
    constructor() {
        this.images = [
            'img/banner1.jpg',
            'img/banner2.jpg',
            'img/banner3.jpg',
			'img/banner4.jpg'
        ];
        
        this.currentIndex = 0;
        this.slideshowInterval = null;
        this.slideshowDuration = 8000; // 8 segundos
    }

    init() {
        this.createSlideshowContainer();
        this.loadImages();
        this.startSlideshow();
        this.setupControls();
    }

    // Criar container do slideshow
    createSlideshowContainer() {
        // Verificar se já existe
        const existingSlideshow = document.getElementById('topSlideshow');
        if (existingSlideshow) {
            existingSlideshow.remove();
        }

        // Criar container principal
        const slideshowContainer = document.createElement('div');
        slideshowContainer.id = 'topSlideshow';
        slideshowContainer.className = 'slideshow-container';
        
        // Aplicar estilos para posicionar no topo
        slideshowContainer.style.cssText = `
            position: relative;
            width: 100%;
            height: 150px;
            overflow: hidden;
            background: #f0f2f5;
            margin-bottom: 1.5rem;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        `;

        // Adicionar antes do primeiro elemento do contentArea
        const contentArea = document.getElementById('contentArea');
        if (contentArea) {
            contentArea.insertBefore(slideshowContainer, contentArea.firstChild);
        } else {
            // Fallback: adicionar ao body
            document.body.insertBefore(slideshowContainer, document.body.firstChild);
        }

        // Criar wrapper para as imagens
        const slidesWrapper = document.createElement('div');
        slidesWrapper.id = 'slidesWrapper';
        slidesWrapper.style.cssText = `
            display: flex;
            width: 100%;
            height: 100%;
            transition: transform 0.5s ease-in-out;
        `;

        slideshowContainer.appendChild(slidesWrapper);

        // Criar indicadores
        const indicatorsContainer = document.createElement('div');
        indicatorsContainer.id = 'slideshowIndicators';
        indicatorsContainer.style.cssText = `
            position: absolute;
            bottom: 10px;
            left: 0;
            right: 0;
            display: flex;
            justify-content: center;
            gap: 8px;
            z-index: 10;
        `;

        slideshowContainer.appendChild(indicatorsContainer);

        // Criar botões de navegação - TOTALMENTE TRANSPARENTES
        const prevButton = document.createElement('button');
        prevButton.id = 'prevSlide';
        prevButton.innerHTML = '‹';
        prevButton.title = 'Slide anterior';
        prevButton.style.cssText = `
            position: absolute;
            left: 15px;
            top: 50%;
            transform: translateY(-50%);
            background: transparent !important;
            color: rgba(255, 255, 255, 0.9);
            border: none;
            width: 45px;
            height: 45px;
            border-radius: 50%;
            font-size: 32px;
            cursor: pointer;
            z-index: 10;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            text-shadow: 0 1px 3px rgba(0,0,0,0.5);
            opacity: 0.7;
        `;

        const nextButton = document.createElement('button');
        nextButton.id = 'nextSlide';
        nextButton.innerHTML = '›';
        nextButton.title = 'Próximo slide';
        nextButton.style.cssText = prevButton.style.cssText;
        nextButton.style.left = 'auto';
        nextButton.style.right = '15px';

        slideshowContainer.appendChild(prevButton);
        slideshowContainer.appendChild(nextButton);

        // Adicionar eventos de hover - BOTÕES APARECEM AO PASSAR MOUSE
        [prevButton, nextButton].forEach(btn => {
            btn.addEventListener('mouseenter', () => {
                btn.style.opacity = '1';
                btn.style.color = 'rgba(255, 255, 255, 1)';
                btn.style.transform = 'translateY(-50%) scale(1.15)';
                btn.style.textShadow = '0 2px 8px rgba(0,0,0,0.7)';
                btn.style.fontWeight = 'bold';
            });
            
            btn.addEventListener('mouseleave', () => {
                btn.style.opacity = '0.7';
                btn.style.color = 'rgba(255, 255, 255, 0.9)';
                btn.style.transform = 'translateY(-50%) scale(1)';
                btn.style.textShadow = '0 1px 3px rgba(0,0,0,0.5)';
                btn.style.fontWeight = 'normal';
            });
            
            // Efeito de clique
            btn.addEventListener('mousedown', () => {
                btn.style.transform = 'translateY(-50%) scale(0.95)';
            });
            
            btn.addEventListener('mouseup', () => {
                btn.style.transform = 'translateY(-50%) scale(1.15)';
            });
        });
    }

    // Carregar imagens - SEMPRE DO SERVIDOR (COM CACHE-BUSTING)
    loadImages() {
        const slidesWrapper = document.getElementById('slidesWrapper');
        const indicatorsContainer = document.getElementById('slideshowIndicators');
        
        if (!slidesWrapper || !indicatorsContainer) return;

        slidesWrapper.innerHTML = '';
        indicatorsContainer.innerHTML = '';

        this.images.forEach((imgSrc, index) => {
            // Criar slide
            const slide = document.createElement('div');
            slide.className = 'slide';
            slide.style.cssText = `
                flex: 0 0 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                position: relative;
                background: #f0f2f5;
            `;

            const img = document.createElement('img');
            
            // ADIÇÃO: Adicionar timestamp para forçar download do servidor (ignorar cache)
            const timestamp = new Date().getTime();
            const cacheBustedUrl = `${imgSrc}?t=${timestamp}`;
            img.src = cacheBustedUrl;
            
            img.alt = `Banner ${index + 1}`;
            img.style.cssText = `
                width: 100%;
                height: 100%;
                object-fit: cover;
                object-position: center;
                border-radius: 8px;
                display: block;
            `;

            // Efeito de carregamento suave
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.3s ease';
            
            img.onload = () => {
                img.style.opacity = '1';
                console.log(`✅ Imagem carregada (sem cache): ${imgSrc}`);
            };
            
            img.onerror = () => {
                console.warn(`⚠️ Imagem não carregada: ${imgSrc}`);
                // Fallback gradiente
                slide.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                slide.style.display = 'flex';
                slide.style.alignItems = 'center';
                slide.style.justifyContent = 'center';
                
                const fallbackText = document.createElement('span');
                fallbackText.textContent = `Banner ${index + 1}`;
                fallbackText.style.cssText = `
                    color: white;
                    font-size: 18px;
                    font-weight: 500;
                    text-shadow: 0 2px 4px rgba(0,0,0,0.3);
                `;
                slide.innerHTML = '';
                slide.appendChild(fallbackText);
            };

            slide.appendChild(img);
            slidesWrapper.appendChild(slide);

            // Criar indicadores transparentes
            const indicator = document.createElement('div');
            indicator.className = 'slide-indicator';
            indicator.dataset.index = index;
            indicator.title = `Ir para slide ${index + 1}`;
            indicator.style.cssText = `
                width: 10px;
                height: 10px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.4);
                cursor: pointer;
                transition: all 0.3s;
                border: 1px solid rgba(255, 255, 255, 0.2);
                backdrop-filter: blur(2px);
                opacity: 0.8;
            `;

            indicator.addEventListener('click', () => {
                this.goToSlide(index);
            });
            
            // Hover nos indicadores
            indicator.addEventListener('mouseenter', () => {
                indicator.style.opacity = '1';
                indicator.style.background = 'rgba(255, 255, 255, 0.9)';
                indicator.style.transform = 'scale(1.4)';
                indicator.style.border = '1px solid rgba(255, 255, 255, 0.6)';
                indicator.style.boxShadow = '0 0 8px rgba(255,255,255,0.3)';
            });
            
            indicator.addEventListener('mouseleave', () => {
                indicator.style.opacity = '0.8';
                indicator.style.transform = 'scale(1)';
                indicator.style.boxShadow = 'none';
                indicator.style.background = index === this.currentIndex 
                    ? 'rgba(255, 255, 255, 0.7)' 
                    : 'rgba(255, 255, 255, 0.4)';
                indicator.style.border = '1px solid rgba(255, 255, 255, 0.2)';
            });

            indicatorsContainer.appendChild(indicator);
        });
        
        // Atualizar slideshow após carregar todas as imagens
        this.updateSlideshow();
    }

    // Iniciar slideshow automático
    startSlideshow() {
        this.stopSlideshow(); // Parar qualquer intervalo existente
        
        this.slideshowInterval = setInterval(() => {
            this.nextSlide();
        }, this.slideshowDuration);
    }

    // Parar slideshow
    stopSlideshow() {
        if (this.slideshowInterval) {
            clearInterval(this.slideshowInterval);
            this.slideshowInterval = null;
        }
    }

    // Configurar controles
    setupControls() {
        const prevBtn = document.getElementById('prevSlide');
        const nextBtn = document.getElementById('nextSlide');

        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.prevSlide();
                this.restartInterval();
                
                // Efeito visual no clique
                prevBtn.style.transform = 'translateY(-50%) scale(0.9)';
                setTimeout(() => {
                    prevBtn.style.transform = 'translateY(-50%) scale(1.15)';
                }, 150);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.nextSlide();
                this.restartInterval();
                
                // Efeito visual no clique
                nextBtn.style.transform = 'translateY(-50%) scale(0.9)';
                setTimeout(() => {
                    nextBtn.style.transform = 'translateY(-50%) scale(1.15)';
                }, 150);
            });
        }

        // Pausar slideshow ao passar o mouse
        const slideshowContainer = document.getElementById('topSlideshow');
        if (slideshowContainer) {
            slideshowContainer.addEventListener('mouseenter', () => {
                this.stopSlideshow();
                
                // Mostrar botões mais visíveis
                [prevBtn, nextBtn].forEach(btn => {
                    if (btn) btn.style.opacity = '0.9';
                });
            });

            slideshowContainer.addEventListener('mouseleave', () => {
                this.startSlideshow();
                
                // Voltar à transparência normal
                [prevBtn, nextBtn].forEach(btn => {
                    if (btn) btn.style.opacity = '0.7';
                });
            });
            
            // Toque no slide para navegar
            slideshowContainer.addEventListener('click', (e) => {
                if (e.target === slideshowContainer || e.target.classList.contains('slide')) {
                    const rect = slideshowContainer.getBoundingClientRect();
                    const clickX = e.clientX - rect.left;
                    const halfWidth = rect.width / 2;
                    
                    if (clickX < halfWidth) {
                        this.prevSlide();
                    } else {
                        this.nextSlide();
                    }
                    this.restartInterval();
                }
            });
        }
    }

    // Ir para slide anterior
    prevSlide() {
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        this.updateSlideshow();
    }

    // Ir para próximo slide
    nextSlide() {
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        this.updateSlideshow();
    }

    // Ir para slide específico
    goToSlide(index) {
        this.currentIndex = index;
        this.updateSlideshow();
        this.restartInterval();
    }

    // Atualizar visualização do slideshow
    updateSlideshow() {
        const slidesWrapper = document.getElementById('slidesWrapper');
        const indicators = document.querySelectorAll('.slide-indicator');

        if (slidesWrapper) {
            slidesWrapper.style.transform = `translateX(-${this.currentIndex * 100}%)`;
        }

        // Atualizar indicadores
        indicators.forEach((indicator, index) => {
            if (indicator && indicator.style) {
                indicator.style.background = index === this.currentIndex 
                    ? 'rgba(255, 255, 255, 0.7)' 
                    : 'rgba(255, 255, 255, 0.4)';
                indicator.style.transform = index === this.currentIndex 
                    ? 'scale(1.2)' 
                    : 'scale(1)';
            }
        });
    }

    // Reiniciar intervalo
    restartInterval() {
        this.stopSlideshow();
        this.startSlideshow();
    }

    // Adicionar imagens dinamicamente
    addImage(imageUrl) {
        this.images.push(imageUrl);
        this.loadImages();
        this.updateSlideshow();
    }

    // Remover imagem
    removeImage(index) {
        if (index >= 0 && index < this.images.length) {
            this.images.splice(index, 1);
            if (this.currentIndex >= this.images.length) {
                this.currentIndex = this.images.length - 1;
            }
            this.loadImages();
            this.updateSlideshow();
        }
    }
    
    // Método para recarregar imagens (forçar download novamente)
    reloadImages() {
        console.log('🔄 Recarregando imagens do servidor...');
        this.loadImages();
        this.restartInterval();
    }
}

// =============================================
// FIM DO SLIDESHOW
// =============================================















// Função auxiliar para inicializar o slideshow
function initSlideshow() {
    const slideshow = new ImageSlideshow();
    slideshow.init();
    return slideshow;
}

// Inicializar automaticamente quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.imageSlideshow = initSlideshow();
    });
} else {
    window.imageSlideshow = initSlideshow();
}

// =============================================
// FIM DO SLIDESHOW
// =============================================















// =============================================
// CONFIGURAÇÃO DE FUSO HORÁRIO - UTC-3 (SÃO PAULO)
// =============================================

// Configurar fuso horário padrão para o Brasil

// CORREÇÃO: Função para converter data local para UTC-3
Date.prototype.getBrasiliaTime = function() {
    // Para converter uma data local para UTC-3:
    // 1. Obter o timestamp UTC
    const utcTimestamp = this.getTime() + (this.getTimezoneOffset() * 60000);
    // 2. Ajustar para UTC-3 (que é UTC - 3 horas)
    const brasiliaOffset = -3 * 60; // -3 horas em minutos
    const brasiliaTimestamp = utcTimestamp + (brasiliaOffset * 60000);
    
    return new Date(brasiliaTimestamp);
};

// Função para obter data atual no formato YYYY-MM-DD (UTC-3)
function getCurrentDateBR() {
    const now = new Date();
    const brTime = now.getBrasiliaTime();
    
    const year = brTime.getUTCFullYear();
    const month = String(brTime.getUTCMonth() + 1).padStart(2, '0');
    const day = String(brTime.getUTCDate()).padStart(2, '0');
    
    return `${year}-${month}-${day}`;
}

// Função para obter hora atual no formato HH:MM (UTC-3)
function getCurrentTimeBR() {
    const now = new Date();
    // Ajustar para UTC-3 (Brasília)
    // UTC-3 = 3 horas atrás do UTC, então para obter hora local de UTC-3:
    // Se estamos em UTC, subtraia 3 horas para obter UTC-3
    // Mas como Date trabalha com hora local, vamos converter:
    
    // Método 1: Usar hora local e ajustar
    const offsetBrasilia = -3; // UTC-3
    const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
    const brasiliaTime = new Date(utcTime + (3600000 * offsetBrasilia));
    
    const hours = String(brasiliaTime.getHours()).padStart(2, '0');
    const minutes = String(brasiliaTime.getMinutes()).padStart(2, '0');
    
    return `${hours}:${minutes}`;
}

// Função para formatar data do banco para exibição DD/MM/YYYY
function formatDateForDisplay(dateString) {
    if (!dateString) return 'N/D';
    
    // Se já estiver no formato YYYY-MM-DD
    if (typeof dateString === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
        const [ano, mes, dia] = dateString.split('-');
        return `${dia}/${mes}/${ano}`;
    }
    
    // Se for um objeto Date
    if (dateString instanceof Date) {
        const dia = String(dateString.getDate()).padStart(2, '0');
        const mes = String(dateString.getMonth() + 1).padStart(2, '0');
        const ano = dateString.getFullYear();
        return `${dia}/${mes}/${ano}`;
    }
    
    // Tentar converter string qualquer
    try {
        const dateObj = new Date(dateString);
        if (!isNaN(dateObj.getTime())) {
            const brDate = dateObj.getBrasiliaTime();
            const dia = String(brDate.getUTCDate()).padStart(2, '0');
            const mes = String(brDate.getUTCMonth() + 1).padStart(2, '0');
            const ano = brDate.getUTCFullYear();
            return `${dia}/${mes}/${ano}`;
        }
    } catch (error) {
        console.error('Erro ao formatar data:', error);
    }
    
    return String(dateString);
}

// Função para converter data BR para ISO (YYYY-MM-DD)
function convertBRDateToISO(dateBR) {
    if (!dateBR) return null;
    
    // Se já estiver no formato YYYY-MM-DD
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateBR)) {
        return dateBR;
    }
    
    // Se estiver no formato DD/MM/YYYY
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateBR)) {
        const [dia, mes, ano] = dateBR.split('/');
        return `${ano}-${mes}-${dia}`;
    }
    
    return dateBR;
}

// Função de teste do fuso horário
function testarFusoHorario() {
    console.log('=== TESTE DE FUSO HORÁRIO UTC-3 ===');
    console.log('Data UTC (servidor):', new Date().toISOString());
    console.log('Data BR (UTC-3):', getCurrentDateBR());
    console.log('Hora BR (UTC-3):', getCurrentTimeBR());
    console.log('Hora local navegador:', new Date().toLocaleTimeString('pt-BR'));
    console.log('Timestamp atual:', new Date().getTime());
    console.log('====================================');
}

// Executar teste inicial
testarFusoHorario();











// =============================================
// DATA SERVICE - Integrado no app.js
// =============================================

class DataService {
	static async makeRequest(action, data = null) {
		try {
			const url = `./api/api.php?action=${action}`;
			console.log(`🔍 [DataService] Fazendo requisição para: ${url}`, data);
			
			const options = {
				method: data ? 'POST' : 'GET',
				headers: {
					'Content-Type': 'application/json; charset=utf-8',
				},
				// Adicionar timeout
				signal: AbortSignal.timeout(30000) // 30 segundos timeout
			};

			if (data) {
				options.body = JSON.stringify(data);
				console.log(`🔍 [DataService] Corpo da requisição:`, options.body);
			}

			const response = await fetch(url, options);
			
			console.log(`🔍 [DataService] Status da resposta: ${response.status} ${response.statusText}`);
			console.log(`🔍 [DataService] Headers:`, Object.fromEntries(response.headers.entries()));
			
			let responseText = await response.text();
			responseText = responseText.trim();
			
			console.log(`🔍 [DataService] Resposta bruta (${responseText.length} chars):`, responseText);
			
			if (!responseText) {
				console.error(`❌ [DataService] Resposta vazia para ${action}`);
				
				// Verificar se foi um DELETE bem-sucedido (às vezes APIs retornam 204 No Content)
				if (response.status === 200 || response.status === 204) {
					console.log(`✅ [DataService] DELETE bem-sucedido (status ${response.status})`);
					return { success: true, message: 'Operação realizada com sucesso' };
				}
				
				throw new Error(`Resposta vazia da API (status ${response.status})`);
			}
			
			// Tentar parsear JSON
			let result;
			try {
				result = JSON.parse(responseText);
				console.log(`✅ [DataService] Resposta parseada:`, result);
			} catch (parseError) {
				console.error(`❌ [DataService] Erro ao parsear JSON:`, parseError);
				console.error(`❌ [DataService] Texto que falhou:`, responseText);
				
				// Se for um DELETE e a resposta não for JSON válido, mas o status for OK
				if (response.status === 200 && action.includes('delete')) {
					console.log(`✅ [DataService] DELETE aceito mesmo com JSON inválido`);
					return { success: true, message: 'Registro excluído' };
				}
				
				throw new Error('Resposta da API não é JSON válido: ' + responseText.substring(0, 100));
			}
			
			if (!result.success) {
				console.error(`❌ [DataService] API retornou erro:`, result.message);
				throw new Error(result.message || 'Erro na API');
			}
			
			return result;
		} catch (error) {
			console.error(`❌ [DataService] Erro em ${action}:`, error);
			
			if (error.name === 'AbortError' || error.message.includes('timeout')) {
				throw new Error('Timeout - Servidor não respondeu a tempo');
			}
			
			if (error.message.includes('Failed to fetch')) {
				throw new Error('Não foi possível conectar ao servidor');
			}
			
			// Se for um erro de JSON mas a ação era delete, considerar sucesso
			if (action.includes('delete') && error.message.includes('JSON')) {
				console.log(`⚠️ [DataService] Considerando DELETE como bem-sucedido apesar de erro JSON`);
				return { success: true, message: 'Operação realizada' };
			}
			
			throw error;
		}
	}
    
    static async updateAbastecimento(id, abastecimento) {
        return await this.makeRequest('updateAbastecimento', { id, ...abastecimento });
    }
    
	// DataService - função deleteAvaria atualizada
	static async deleteAvaria(id) {
		console.log('🔍 [DataService] Excluindo avaria ID:', id);
		try {
			// Usar o endpoint específico para excluir com fotos
			const response = await fetch('./api/delete_avaria_com_fotos.php', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({ id: id })
			});
			
			const result = await response.json();
			console.log('🔍 [DataService] Resposta da exclusão com fotos:', result);
			return result;
			
		} catch (error) {
			console.error('❌ [DataService] Erro ao excluir avaria:', error);
			throw error;
		}
	}
	//Edição comunicação avarias
	static async updateAvaria(id, avaria) {
		return await this.makeRequest('updateAvaria', { id, ...avaria });
	}
    // Motoristas
    static async getMotoristas() {
        try {
            const result = await this.makeRequest('getMotoristas');
            return result.data || [];
        } catch (error) {
            console.error('Erro ao buscar motoristas:', error);
            return [];
        }
    }

    static async createMotorista(motorista) {
        return await this.makeRequest('createMotorista', motorista);
    }

    static async updateMotorista(id, motorista) {
        return await this.makeRequest('updateMotorista', { id, ...motorista });
    }

    static async deleteMotorista(id) {
        return await this.makeRequest('deleteMotorista', { id });
    }

    // Viaturas (ATUALIZADAS COM SALDO_ORIGINAL)
    static async getViaturas() {
        try {
            const result = await this.makeRequest('getViaturas');
            return result.data || [];
        } catch (error) {
            console.error('Erro ao buscar viaturas:', error);
            return [];
        }
    }

    static async createViatura(viatura) {
        // Garantir que saldo_original seja enviado
        const dadosViatura = {
            ...viatura,
            saldo_original: viatura.saldo_original || viatura.saldo || 0
        };
        console.log('🔍 [DataService] Criando viatura com dados:', dadosViatura);
        return await this.makeRequest('createViatura', dadosViatura);
    }

    static async updateViatura(id, viatura) {
        // Se saldo_original não for fornecido, não incluir no update para não sobrescrever
        const dadosUpdate = { ...viatura };
        
        // Se for um reset mensal (apenas saldo), não incluir outros campos
        if (Object.keys(dadosUpdate).length === 1 && dadosUpdate.saldo !== undefined) {
            console.log('🔍 [DataService] Reset mensal - atualizando apenas saldo');
            return await this.makeRequest('updateViatura', { 
                id, 
                saldo: dadosUpdate.saldo 
            });
        }
        
        // Para edição completa, incluir todos os campos
        console.log('🔍 [DataService] Atualizando viatura completa:', dadosUpdate);
        return await this.makeRequest('updateViatura', { id, ...dadosUpdate });
    }

    static async updateViaturaSaldoApenas(id, saldo) {
        // Método específico para atualizar apenas o saldo (sem afetar saldo_original)
        console.log('🔍 [DataService] Atualizando apenas saldo da viatura:', id, 'para R$', saldo);
        return await this.makeRequest('updateViatura', { 
            id, 
            saldo: saldo 
        });
    }

    static async updateViaturaSaldoBase(id, saldo_original) {
        // Método específico para atualizar apenas o saldo base
        console.log('🔍 [DataService] Atualizando saldo base da viatura:', id, 'para R$', saldo_original);
        return await this.makeRequest('updateViatura', { 
            id, 
            saldo_original: saldo_original 
        });
    }

    static async deleteViatura(id) {
        return await this.makeRequest('deleteViatura', { id });
    }

    // Uso de Viaturas
    static async getUsoViaturas() {
        try {
            const result = await this.makeRequest('getUsoViaturas');
            return result.data || [];
        } catch (error) {
            console.error('Erro ao buscar uso de viaturas:', error);
            return [];
        }
    }

    static async createUsoViatura(uso) {
        return await this.makeRequest('createUsoViatura', uso);
    }

    static async updateUsoViatura(id, uso) {
        return await this.makeRequest('updateUsoViatura', { id, ...uso });
    }

    // Abastecimentos
    static async getAbastecimentos() {
        try {
            const result = await this.makeRequest('getAbastecimentos');
            return result.data || [];
        } catch (error) {
            console.error('Erro ao buscar abastecimentos:', error);
            return [];
        }
    }

    static async createAbastecimento(abastecimento) {
        return await this.makeRequest('createAbastecimento', abastecimento);
    }

	static async deleteUsoViatura(id) {
		try {
			console.log(`[DataService] Excluindo uso de viatura ID: ${id}`);
			const result = await this.makeRequest('deleteUsoViatura', { id: id });
			console.log(`[DataService] Resultado da exclusão:`, result);
			return result;
		} catch (error) {
			console.error('Erro ao excluir uso de viatura:', error);
			throw error;
		}
	}


    // Avarias
    static async getAvarias() {
        try {
            const result = await this.makeRequest('getAvarias');
            return result.data || [];
        } catch (error) {
            console.error('Erro ao buscar avarias:', error);
            return [];
        }
    }

	static async createAvaria(avaria) {
		return await this.makeRequest('createAvaria', avaria);
	}

    static async updateAvaria(id, avaria) {
        return await this.makeRequest('updateAvaria', { id, ...avaria });
    }
    
    static async deleteAvaria(id) {
        return await this.makeRequest('deleteAvaria', { id });
    }

    // Empréstimos
    static async getEmprestimos() {
        try {
            const result = await this.makeRequest('getEmprestimos');
            return result.data || [];
        } catch (error) {
            console.error('Erro ao buscar empréstimos:', error);
            return [];
        }
    }

    static async createEmprestimo(emprestimo) {
        return await this.makeRequest('createEmprestimo', emprestimo);
    }

    // NOVO: Método específico para migração de viaturas
    static async migrarViaturasParaSaldoOriginal() {
        try {
            console.log('🔍 [DataService] Iniciando migração de saldo_original...');
            const result = await this.makeRequest('migrarSaldoOriginal');
            return result;
        } catch (error) {
            console.error('Erro na migração de saldo_original:', error);
            throw error;
        }
    }

    // NOVO: Método para obter resumo de saldos
    static async getResumoSaldos() {
        try {
            const result = await this.makeRequest('getResumoSaldos');
            return result.data || [];
        } catch (error) {
            console.error('Erro ao buscar resumo de saldos:', error);
            return [];
        }
    }
}

console.log('✅ DataService integrado no app.js');

// =============================================
// FIM DO DATA SERVICE - INÍCIO DO SISTEMA PRINCIPAL
// =============================================

// NO INÍCIO DO app.js - ANTES DA CLASSE
console.log('=== INICIANDO SISTEMA FROTA ===');

// Função de teste da API
async function testarAPI() {
    try {
        console.log('🔍 Testando conexão com API...');
        const response = await fetch('./api/api.php?action=test');
        
        // Verificar se a resposta está vazia
        let responseText = await response.text();
        console.log('🔍 Resposta bruta do teste:', responseText);
        
        responseText = responseText.trim();
        
        if (!responseText) {
            console.error('❌ API retornou resposta vazia');
            return false;
        }
        
        // Tentar parsear o JSON
        let data;
        try {
            data = JSON.parse(responseText);
        } catch (parseError) {
            console.error('❌ Erro ao parsear JSON do teste:', parseError);
            
            // Tentar extrair JSON de resposta com lixo
            const jsonMatch = responseText.match(/\{.*\}/s);
            if (jsonMatch) {
                console.log('🔍 Tentando extrair JSON da resposta...');
                data = JSON.parse(jsonMatch[0]);
            } else {
                throw new Error('Resposta não é JSON válido');
            }
        }
        
        console.log('✅ Resposta do teste:', data);
        return data.success;
    } catch (error) {
        console.error('❌ Erro no teste da API:', error);
        return false;
    }
}

// Testar ao carregar a página
document.addEventListener('DOMContentLoaded', async function() {
    console.log('🔍 Página carregada, testando API...');
    const apiFuncionando = await testarAPI();
    if (!apiFuncionando) {
        console.error('❌ API não está funcionando corretamente');
        // Não mostrar alerta para não incomodar o usuário
        // O sistema tentará carregar mesmo com a API com problemas
    } else {
        console.log('✅ API está funcionando corretamente');
    }
});// Sistema principal da aplicação




// Defina a URL base da API
const API_BASE_URL = window.location.origin + '/api/api.php';

class FrotaSystem {
    constructor() {
        // REMOVER: localStorage e substituir por arrays vazios
        this.motoristas = [];
        this.viaturas = [];
        this.registrosUso = [];
        this.avarias = [];
        this.abastecimentos = [];
        this.emprestimos = [];
        
        this.init();
    }

	async init() {
		console.log('🔍 Inicializando FrotaSystem...');
		
		// Testar fuso horário
		testarFusoHorario();
		
		// Testar API primeiro
		await this.testarConexaoAPI();
		
		// Carregar dados
		await this.carregarDadosIniciais();
		this.loadUserInfo();
		this.setupNavigation();
		this.setupMobileMenu();
		this.setupHomeButton();
		this.showAdminCards();
		
		// VERIFICAR RESET MENSAL - COM PROTEÇÃO
		try {
			console.log('🔍 Verificando reset mensal...');
			await this.verificarResetMensal();
		} catch (error) {
			console.error('⚠️ Erro na verificação do reset mensal:', error);
			// Não impedir a inicialização do sistema
		}
		
		// Verificar status (debug)
		this.verificarStatusReset();
		
		this.limparUsuariosExcluidos();
		this.setupModalEvents();
		
		// VERIFICAR SE TEM REGISTRO EM ABERTO E NOTIFICAR
		const user = auth.getCurrentUser();
		if (user) {
			const registroAberto = this.verificarRegistroAberto();
			if (registroAberto) {
				console.log('⚠️ Motorista tem registro em aberto:', registroAberto);
				// Adicionar notificação após 2 segundos
				setTimeout(() => {
					this.adicionarNotificacaoRegistroAberto();
				}, 2000);
			}
		}
		
		// INICIALIZAR SLIDESHOW DE IMAGENS
		this.initSlideshow();
		
		console.log('✅ FrotaSystem inicializado com sucesso!');
		console.log('🕐 Fuso horário configurado: UTC-3 (São Paulo)');
		console.log('📅 Data atual (UTC-3):', getCurrentDateBR());
		console.log('⏰ Hora atual (UTC-3):', getCurrentTimeBR());
	}
	
	// Método para inicializar o slideshow
	initSlideshow() {
		try {
			// Verificar se estamos na página principal
			if (!window.location.pathname.includes('dashboard.html')) {
				console.log('ℹ️ Slideshow não inicializado: não está na página principal');
				return;
			}
			
			// Verificar se o slideshow já existe
			if (this.imageSlideshow) {
				console.log('ℹ️ Slideshow já inicializado');
				return;
			}
			
			// Criar instância do slideshow
			this.imageSlideshow = new ImageSlideshow();
			
			// Aguardar um pouco para garantir que o DOM esteja pronto
			setTimeout(() => {
				try {
					this.imageSlideshow.init();
					console.log('✅ Slideshow de imagens inicializado com sucesso!');
				} catch (error) {
					console.error('❌ Erro ao inicializar slideshow:', error);
				}
			}, 500);
			
		} catch (error) {
			console.error('❌ Erro na inicialização do slideshow:', error);
		}
	}
	
	// FUNÇÃO: Formatar data do banco para exibição DD/MM/YYYY
	formatarDataDoBanco(dataString) {
		// Usar data atual do sistema se não for fornecida
		let data;
		
		if (!dataString) {
			data = new Date();
		} else if (typeof dataString === 'string') {
			// Verificar se é formato YYYY-MM-DD do banco
			if (/^\d{4}-\d{2}-\d{2}$/.test(dataString)) {
				const partes = dataString.split('-');
				if (partes.length === 3) {
					// Formatar para DD/MM/YYYY
					return `${partes[2]}/${partes[1]}/${partes[0]}`;
				}
			}
			
			// Se tiver timestamp, criar a partir da string
			try {
				data = new Date(dataString);
			} catch (error) {
				data = new Date(); // Fallback para data atual
			}
		} else if (dataString instanceof Date) {
			data = dataString;
		} else {
			data = new Date(); // Fallback para data atual
		}
		
		// Formatar para DD/MM/YYYY
		const dia = String(data.getDate()).padStart(2, '0');
		const mes = String(data.getMonth() + 1).padStart(2, '0');
		const ano = data.getFullYear();
		
		return `${dia}/${mes}/${ano}`;
	}

	// Adicionar método de teste
	async testarConexaoAPI() {
		try {
			console.log('🔍 Testando conexão com banco de dados...');
			
			// Testar várias rotas da API
			const endpoints = ['getMotoristas', 'getViaturas', 'getUsoViaturas'];
			
			for (const endpoint of endpoints) {
				try {
					const response = await fetch(`./api/api.php?action=${endpoint}`);
					const data = await response.json();
					console.log(`🔍 ${endpoint}:`, data.success ? '✅ OK' : '❌ Erro', data);
				} catch (error) {
					console.error(`❌ Erro em ${endpoint}:`, error);
				}
			}
			
		} catch (error) {
			console.error('❌ Erro geral no teste da API:', error);
		}
	}
	//#############################################################################################
	// Inicio das funções auxiliares para o campo de busca da tela de visualzar viaturas ativas ###
	//#############################################################################################
	
	// =============================================
	// MÉTODOS AUXILIARES PARA DATA/HORA DO SISTEMA
	// =============================================

	// Obter data atual no formato YYYY-MM-DD
	obterDataAtualFormatada() {
		const hoje = new Date();
		const ano = hoje.getFullYear();
		const mes = String(hoje.getMonth() + 1).padStart(2, '0');
		const dia = String(hoje.getDate()).padStart(2, '0');
		return `${ano}-${mes}-${dia}`;
	}

	// Obter hora atual no formato HH:MM
	obterHoraAtualFormatada() {
		const agora = new Date();
		const horas = String(agora.getHours()).padStart(2, '0');
		const minutos = String(agora.getMinutes()).padStart(2, '0');
		return `${horas}:${minutos}`;
	}

	// Obter data e hora atuais para timestamp
	obterDataHoraAtual() {
		return new Date();
	}

	// Obter data em formato brasileiro (DD/MM/YYYY)
	obterDataBrasileira(data = null) {
		const dataObj = data ? new Date(data) : new Date();
		const dia = String(dataObj.getDate()).padStart(2, '0');
		const mes = String(dataObj.getMonth() + 1).padStart(2, '0');
		const ano = dataObj.getFullYear();
		return `${dia}/${mes}/${ano}`;
	}

	// Obter data/hora completa em formato brasileiro
	obterDataHoraBrasileira() {
		const agora = new Date();
		const data = this.obterDataBrasileira(agora);
		const horas = String(agora.getHours()).padStart(2, '0');
		const minutos = String(agora.getMinutes()).padStart(2, '0');
		return `${data} ${horas}:${minutos}`;
	}

	// Verificar se uma data é hoje
	ehHoje(dataString) {
		if (!dataString) return false;
		
		const hoje = this.obterDataAtualFormatada();
		const dataComparar = new Date(dataString);
		const dataCompararFormatada = dataComparar.toISOString().split('T')[0];
		
		return hoje === dataCompararFormatada;
	}

	// Obter primeiro dia do mês atual
	obterPrimeiroDiaMes() {
		const hoje = new Date();
		return new Date(hoje.getFullYear(), hoje.getMonth(), 1);
	}

	// Obter último dia do mês atual
	obterUltimoDiaMes() {
		const hoje = new Date();
		return new Date(hoje.getFullYear(), hoje.getMonth() + 1, 0);
	}
	
	// NOVA FUNÇÃO: Filtrar viaturas ativas com busca
	async filtrarViaturasAtivas() {
		const periodo = document.getElementById('filtroPeriodo').value;
		const status = document.getElementById('filtroStatus').value;
		const busca = document.getElementById('filtroBuscaViaturasAtivas').value.toLowerCase();
		
		let periodoFiltro = periodo;
		if (periodo === 'especifico') {
			periodoFiltro = document.getElementById('filtroDataEspecifica').value;
		}
		
		let listaHTML = await this.gerarListaViaturasAtivasOtimizada(periodoFiltro, status);
		
		// Aplicar filtro de busca se houver texto
		if (busca) {
			const tempDiv = document.createElement('div');
			tempDiv.innerHTML = `<table><tbody>${listaHTML}</tbody></table>`;
			const linhas = tempDiv.querySelectorAll('tr');
			
			let linhasFiltradas = '';
			
			linhas.forEach(linha => {
				const textoLinha = linha.textContent.toLowerCase();
				if (textoLinha.includes(busca)) {
					linhasFiltradas += linha.outerHTML;
				}
			});
			
			if (linhasFiltradas === '') {
				listaHTML = `
					<tr>
						<td colspan="11" style="text-align: center; padding: 2rem; color: #666;">
							Nenhum registro encontrado para a busca: "${busca}"
						</td>
					</tr>
				`;
			} else {
				listaHTML = linhasFiltradas;
			}
		}
		
		document.getElementById('listaViaturasAtivas').innerHTML = listaHTML;
		
		// Atualizar contadores
		await this.atualizarContadoresViaturasFiltradas(listaHTML);

		// Configurar tooltips novamente
		setTimeout(() => {
			const cells = document.querySelectorAll('.data-table-optimized td');
			cells.forEach(cell => {
				if (cell.scrollWidth > cell.clientWidth) {
					cell.setAttribute('title', cell.textContent);
				}
			});
		}, 100);
	}

	// NOVA FUNÇÃO: Atualizar contadores baseado nos resultados filtrados
	async atualizarContadoresViaturasFiltradas(listaHTML) {
		const tempDiv = document.createElement('div');
		tempDiv.innerHTML = `<table><tbody>${listaHTML}</tbody></table>`;
		const linhas = tempDiv.querySelectorAll('tr');
		
		let viaturasAtivasCount = 0;
		let viaturasInativasCount = 0;
		
		linhas.forEach(linha => {
			const textoLinha = linha.textContent.toLowerCase();
			if (textoLinha.includes('não ativada')) {
				viaturasInativasCount++;
			} else if (!textoLinha.includes('nenhum registro') && !textoLinha.includes('colspan')) {
				viaturasAtivasCount++;
			}
		});
		
		const totalRegistrosElement = document.querySelector('.total-registros');
		if (totalRegistrosElement) {
			const totalRegistros = viaturasAtivasCount + viaturasInativasCount;
			totalRegistrosElement.textContent = totalRegistros;
		}
		
		document.querySelector('.numero-viaturas').textContent = viaturasAtivasCount;
		document.querySelector('.numero-inativas').textContent = viaturasInativasCount;
	}

	// NOVA FUNÇÃO: Limpar filtros
	limparFiltrosViaturasAtivas() {
		document.getElementById('filtroPeriodo').value = 'hoje';
		document.getElementById('filtroStatus').value = 'ativas';
		document.getElementById('filtroBuscaViaturasAtivas').value = '';
		document.getElementById('dataEspecificaContainer').style.display = 'none';
		
		this.filtrarViaturasAtivas();
	}

	// FUNÇÃO MODIFICADA: Obter viaturas ativas hoje
	async obterViaturasAtivasHoje() {
		const hoje = this.obterDataAtualFormatada();
		return this.registrosUso.filter(registro => 
			registro.data_inicial === hoje && !registro.km_final
		);
	}

	// FUNÇÃO MODIFICADA: Obter viaturas não ativadas hoje
	async obterViaturasNaoAtivadasHoje() {
		const hoje = this.obterDataAtualFormatada();
		const viaturasAtivas = (await this.obterViaturasAtivasHoje()).map(v => v.viatura_id);
		return this.viaturas.filter(viatura => 
			viatura.status === 'ATIVA' && !viaturasAtivas.includes(viatura.id)
		);
	}

	// FUNÇÃO MODIFICADA: Gerar lista de viaturas ativas otimizada
	async gerarListaViaturasAtivasOtimizada(periodo = 'hoje', status = 'ativas') {
		try {
			// Garantir que os dados estejam carregados
			if (this.registrosUso.length === 0) {
				await this.carregarDadosIniciais();
			}
			
			let registrosFiltrados = [];
			const hoje = new Date();
			
			// Determinar o período
			let dataFiltroInicio = new Date();
			let dataFiltroFim = new Date();
			
			switch (periodo) {
				case 'hoje':
					dataFiltroInicio.setHours(0, 0, 0, 0);
					dataFiltroFim.setHours(23, 59, 59, 999);
					break;
				case 'ontem':
					dataFiltroInicio.setDate(hoje.getDate() - 1);
					dataFiltroInicio.setHours(0, 0, 0, 0);
					dataFiltroFim.setDate(hoje.getDate() - 1);
					dataFiltroFim.setHours(23, 59, 59, 999);
					break;
				case 'semana':
					dataFiltroInicio.setDate(hoje.getDate() - hoje.getDay());
					dataFiltroInicio.setHours(0, 0, 0, 0);
					break;
				case 'mes':
					dataFiltroInicio = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
					dataFiltroInicio.setHours(0, 0, 0, 0);
					break;
				case 'ano':
					dataFiltroInicio = new Date(hoje.getFullYear(), 0, 1);
					dataFiltroInicio.setHours(0, 0, 0, 0);
					break;
				case 'especifico':
					if (periodo.match(/^\d{4}-\d{2}-\d{2}$/)) {
						dataFiltroInicio = new Date(periodo);
						dataFiltroInicio.setHours(0, 0, 0, 0);
						dataFiltroFim = new Date(periodo);
						dataFiltroFim.setHours(23, 59, 59, 999);
					}
					break;
				case 'todos':
					// Todos os registros - sem filtro de data
					dataFiltroInicio = new Date(0); // Data mínima
					break;
			}
			
			// Filtrar registros por data
			registrosFiltrados = this.registrosUso.filter(registro => {
				if (!registro.data_inicial) return false;
				
				const dataRegistro = new Date(registro.data_inicial);
				
				// Para período 'todos', incluir todos os registros
				if (periodo === 'todos') return true;
				
				// Para outros períodos, verificar se está dentro do intervalo
				return dataRegistro >= dataFiltroInicio && dataRegistro <= dataFiltroFim;
			});
			
			// Ordenar por data mais recente
			registrosFiltrados.sort((a, b) => {
				const dataA = new Date(a.data_inicial);
				const dataB = new Date(b.data_inicial);
				return dataB - dataA; // Decrescente (mais recente primeiro)
			});
			
			// Verificar se é para mostrar viaturas não ativadas
			if (status === 'inativas') {
				const viaturasAtivasIds = registrosFiltrados
					.filter(r => !r.km_final) // Apenas registros não finalizados
					.map(r => r.viatura_id);
				
				const viaturasNaoAtivadas = this.viaturas.filter(viatura => 
					viatura.status === 'ATIVA' && !viaturasAtivasIds.includes(viatura.id)
				);
				
				if (viaturasNaoAtivadas.length === 0) {
					return `
						<tr>
							<td colspan="11" style="text-align: center; padding: 2rem; color: #666;">
								Nenhuma viatura não ativada encontrada
							</td>
						</tr>
					`;
				}
				
				return viaturasNaoAtivadas.map(viatura => {
					const viaturaText = `${viatura.patrimonio} - ${viatura.placa}`;
					return `
						<tr>
							<td>${this.formatarDataDoBanco(new Date().toISOString().split('T')[0])}</td>
							<td>-</td>
							<td title="${viaturaText}">${viaturaText}</td>
							<td colspan="4" style="text-align: center; color: #666;">- NÃO ATIVADA -</td>
							<td>-</td>
							<td>-</td>
							<td>
								<span class="status-badge-compact status-nao-ativada">Não Ativada</span>
							</td>
							<td>-</td>
						</tr>
					`;
				}).join('');
			}
			
			// Se não há registros para o período
			if (registrosFiltrados.length === 0) {
				return `
					<tr>
						<td colspan="11" style="text-align: center; padding: 2rem; color: #666;">
							Nenhum registro encontrado para o período selecionado
						</td>
					</tr>
				`;
			}
			
			// Gerar HTML das linhas
			return registrosFiltrados.map(registro => {
				const viatura = this.viaturas.find(v => v.id === registro.viatura_id);
				const motorista = this.motoristas.find(m => m.id === registro.motorista_id);
				
				const placa = viatura ? viatura.placa : 'N/E';
				const patrimonio = viatura ? viatura.patrimonio : 'N/E';
				const viaturaText = `${patrimonio} - ${placa}`;
				
				const matricula = motorista ? motorista.matricula : 'N/E';
				const cpf = motorista ? motorista.cpf : 'N/E';
				const graduacao = motorista ? motorista.graduacao : '';
				const nomeGuerra = motorista ? (motorista.nome_guerra || motorista.nomeGuerra) : 'N/E';
				const motoristaText = `${graduacao} ${nomeGuerra}`.trim();
				
				const motoristaDisplay = motoristaText.length > 20 ? 
					motoristaText.substring(0, 17) + '...' : motoristaText;
				
				const missaoText = registro.emprego_missao && registro.emprego_missao.length > 25 ? 
					registro.emprego_missao.substring(0, 22) + '...' : (registro.emprego_missao || 'N/E');
				
				const statusTexto = registro.km_final ? 'Finalizada' : 'Em Andamento';
				const statusClasse = registro.km_final ? 'status-finalizada' : 'status-ativo';
				
				return `
					<tr>
						<td title="${this.formatarDataDoBanco(registro.data_inicial)}">
							${this.formatarDataDoBanco(registro.data_inicial)}
						</td>
						<td>${registro.hora_inicial || '-'}</td>
						<td title="${viaturaText}">${viaturaText}</td>
						<td title="${motoristaText}">${motoristaDisplay}</td>
						<td>${matricula}</td>
						<td>${cpf}</td>
						<td title="${registro.emprego_missao || 'N/E'}">${missaoText}</td>
						<td>${registro.km_inicial || '-'}</td>
						<td>${registro.km_final || '-'}</td>
						<td>
							<span class="status-badge-compact ${statusClasse}">
								${statusTexto}
							</span>
						</td>
						<td>
							<button class="btn-action btn-view" onclick="frotaSystem.verDetalhesRegistro('${registro.id}')" title="Ver detalhes completos">
								📋
							</button>
						</td>
					</tr>
				`;
			}).join('');
			
		} catch (error) {
			console.error('Erro ao gerar lista de viaturas ativas:', error);
			return `
				<tr>
					<td colspan="11" style="text-align: center; padding: 2rem; color: #666;">
						Erro ao carregar dados. Tente novamente.
					</td>
				</tr>
			`;
		}
	}
	// NOVA FUNÇÃO: Carregar fotos da avaria
	async carregarFotosAvaria(avariaId) {
		try {
			console.log('🔍 Carregando fotos da avaria:', avariaId);
			
			// Buscar as fotos da API
			const response = await fetch(`./api/api.php?action=getFotosAvaria&avaria_id=${avariaId}`);
			const result = await response.json();
			
			if (result.success && result.data && result.data.length > 0) {
				// Atualizar a avaria localmente com as fotos
				const avariaIndex = this.avarias.findIndex(a => a.id === avariaId);
				if (avariaIndex !== -1) {
					this.avarias[avariaIndex].fotos = JSON.stringify(result.data.map(foto => foto.nome_arquivo));
					
					// Recarregar os detalhes da avaria
					this.verDetalhesAvaria(avariaId);
					
					alert(`✅ ${result.data.length} fotos carregadas com sucesso!`);
				}
			} else {
				alert('⚠️ Nenhuma foto encontrada para esta avaria.');
			}
		} catch (error) {
			console.error('❌ Erro ao carregar fotos:', error);
			alert('❌ Erro ao carregar fotos. Tente novamente.');
		}
	}

	// FUNÇÃO: Carregar página de visualização de abastecimentos para administradores
	async loadVisualizarAbastecimentosPage(container) {
		// Recarregar dados mais recentes
		await this.carregarDadosIniciais();
		
		// Verificar se o usuário é administrador
		const user = auth.getCurrentUser();
		const isAdmin = user && user.isAdmin;
		
		// Filtrar abastecimentos baseado no tipo de usuário
		let abastecimentosParaExibir;
		if (isAdmin) {
			// Administrador: Ver todos os abastecimentos
			abastecimentosParaExibir = this.abastecimentos;
		} else {
			// Motorista: Ver apenas seus próprios abastecimentos
			abastecimentosParaExibir = this.abastecimentos.filter(
				abastecimento => abastecimento.motorista_id === user.id
			);
		}
		
		container.innerHTML = `
			<div class="page-content fade-in">
				<div class="form-section">
					<h2>⛽ Visualização de Abastecimentos</h2>
					
					<!-- Informação sobre o modo de visualização -->
					<div style="margin-bottom: 1rem; padding: 0.75rem; background: #f0f9ff; border-radius: 6px; border-left: 4px solid #1e3c72;">
						${isAdmin ? 
							'<strong>👑 Modo Administrador:</strong> Visualizando TODOS os abastecimentos registrados.' :
							'<strong>👤 Modo Motorista:</strong> Visualizando apenas SEUS abastecimentos.'
						}
					</div>
					
					<div class="filtros-container">
						<div class="form-row">
							<div class="form-group">
								<label for="filtroPeriodoAbastecimentos">Período</label>
								<select id="filtroPeriodoAbastecimentos">
									<option value="todos">Todos os Registros</option>
									<option value="hoje">Hoje</option>
									<option value="ontem">Ontem</option>
									<option value="semana">Esta Semana</option>
									<option value="mes">Este Mês</option>
									<option value="especifico">Data Específica</option>
								</select>
							</div>
							<div class="form-group" id="dataEspecificaAbastecimentosContainer" style="display: none;">
								<label for="filtroDataEspecificaAbastecimentos">Data Específica</label>
								<input type="date" id="filtroDataEspecificaAbastecimentos">
							</div>
							<div class="form-group">
								<label for="filtroCombustivel">Combustível</label>
								<select id="filtroCombustivel">
									<option value="todos">Todos os Tipos</option>
									<option value="GASOLINA">Gasolina</option>
									<option value="GASOLINA_ADITIVADA">Gasolina Aditivada</option>
									<option value="ETANOL">Etanol</option>
									<option value="DIESEL">Diesel</option>
									<option value="DIESEL_S10">Diesel S10</option>
								</select>
							</div>
						</div>
						
						<div class="form-row">
							<div class="form-group">
								<input type="text" id="filtroBuscaAbastecimentos" placeholder="Buscar por placa, patrimônio ou posto..." class="search-input">
							</div>
						</div>

						<div class="form-row">
							<div class="form-group">
								<button type="button" class="btn-primary" onclick="frotaSystem.filtrarAbastecimentos()">
									<span class="btn-icon">🔍</span>
									Aplicar Filtros
								</button>
								${isAdmin ? `
									<button type="button" class="btn-secondary" onclick="frotaSystem.exportarRelatorioAbastecimentos('pdf')">
										<span class="btn-icon">📄</span>
										Exportar PDF
									</button>
								` : ''}
								<button type="button" class="btn-secondary" onclick="frotaSystem.limparFiltrosAbastecimentos()">
									<span class="btn-icon">🗑️</span>
									Limpar Filtros
								</button>
							</div>
						</div>
					</div>

					<div class="resumo-cards">
						<div class="cards-grid">
							<div class="card">
								<h3>Total de Abastecimentos</h3>
								<p class="total-abastecimentos">${abastecimentosParaExibir.length}</p>
							</div>
							<div class="card">
								<h3>Valor Total (R$)</h3>
								<p class="valor-total-abastecimentos">R$ ${this.calcularValorTotalAbastecimentos(abastecimentosParaExibir)}</p>
							</div>
							<div class="card">
								<h3>Litros Total</h3>
								<p class="litros-total-abastecimentos">${this.calcularLitrosTotalAbastecimentos(abastecimentosParaExibir)}L</p>
							</div>
							<div class="card">
								<h3>Média por Litro (R$)</h3>
								<p class="media-litro-abastecimentos">R$ ${this.calcularMediaPorLitro(abastecimentosParaExibir)}</p>
							</div>
						</div>
					</div>

					<!-- Tabela de Abastecimentos -->
					<div class="table-container-optimized">
						<table class="data-table-optimized" id="tabelaAbastecimentos">
							<thead>
								<tr>
									<th>Data</th>
									<th>Hora</th>
									<th>Viatura</th>
									<th>Placa</th>
									${isAdmin ? '<th>Motorista</th>' : ''}
									<th>Combustível</th>
									<th>Litros</th>
									<th>Valor (R$)</th>
									<th>Posto</th>
									<th>KM</th>
									<th>Ações</th>
								</tr>
							</thead>
							<tbody id="listaAbastecimentos">
								${this.gerarListaAbastecimentos(abastecimentosParaExibir, isAdmin)}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		`;

		// Configurar eventos dos filtros
		document.getElementById('filtroPeriodoAbastecimentos').addEventListener('change', (e) => {
			const dataEspecificaContainer = document.getElementById('dataEspecificaAbastecimentosContainer');
			if (e.target.value === 'especifico') {
				dataEspecificaContainer.style.display = 'block';
			} else {
				dataEspecificaContainer.style.display = 'none';
			}
		});

		// Configurar busca em tempo real
		document.getElementById('filtroBuscaAbastecimentos').addEventListener('input', (e) => {
			this.filtrarAbastecimentos();
		});

		// Configurar tooltips
		this.aplicarTooltipsTabela();
	}
	
	// FUNÇÃO AUXILIAR: Obter último abastecimento do usuário logado
	obterUltimoAbastecimentoUsuario() {
		const user = auth.getCurrentUser();
		if (!user) return null;

		// Filtrar abastecimentos do usuário logado e pegar o mais recente
		const abastecimentosUsuario = this.abastecimentos
			.filter(abastecimento => abastecimento.motorista_id === user.id)
			.sort((a, b) => new Date(b.data_abastecimento + ' ' + b.hora_abastecimento) - new Date(a.data_abastecimento + ' ' + a.hora_abastecimento));

		return abastecimentosUsuario.length > 0 ? abastecimentosUsuario[0] : null;
	}

	// FUNÇÃO: Gerar lista de abastecimentos (ATUALIZADA COM MOTORISTA E CORREÇÃO DE FILTRO)
	gerarListaAbastecimentos(abastecimentosFiltrados = null) {
		const abastecimentos = abastecimentosFiltrados || this.abastecimentos;
		
		if (abastecimentos.length === 0) {
			return `
				<tr>
					<td colspan="12" style="text-align: center; padding: 2rem; color: #666;">
						Nenhum abastecimento encontrado para os filtros selecionados
					</td>
				</tr>
			`;
		}

		// Ordenar por data mais recente
		const abastecimentosOrdenados = [...abastecimentos].sort((a, b) => 
			new Date(b.data_abastecimento) - new Date(a.data_abastecimento)
		);

		return abastecimentosOrdenados.map(abastecimento => {
			// Buscar dados da viatura - IMPORTANTE: usar this.viaturas
			const viatura = this.viaturas.find(v => v.id === abastecimento.viatura_id);
			const patrimonio = viatura ? viatura.patrimonio : 'N/E';
			const placa = viatura ? viatura.placa : 'N/E';

			// Buscar dados do motorista - IMPORTANTE: usar this.motoristas
			const motorista = this.motoristas.find(m => m.id === abastecimento.motorista_id);
			const nomeGuerra = motorista ? (motorista.nome_guerra || motorista.nomeGuerra) : 'N/E';
			const matricula = motorista ? motorista.matricula : 'N/E';
			const graduacao = motorista ? motorista.graduacao : '';

			const valorFormatado = parseFloat(abastecimento.valor_total).toFixed(2);
			const litrosFormatado = parseFloat(abastecimento.litros).toFixed(1);

			// Formatar nome do motorista com graduação
			const motoristaDisplay = `${graduacao ? graduacao + ' ' : ''}${nomeGuerra}`;
			
			return `
				<tr>
					<td title="${this.formatarDataHoraSemFuso(abastecimento.data_abastecimento, abastecimento.hora_abastecimento)}">
						${this.formatarDataSemFuso(abastecimento.data_abastecimento)}
					</td>
					<td>${abastecimento.hora_abastecimento}</td>
					<td title="${patrimonio}">${patrimonio}</td>
					<td>${placa}</td>
					<td title="${motoristaDisplay} - ${matricula}">
						<div style="display: flex; flex-direction: column;">
							<strong>${motoristaDisplay}</strong>
							<small style="color: #666; font-size: 0.8em;">Matrícula: ${matricula}</small>
						</div>
					</td>
					<td>
						<span class="status-badge-compact ${this.getCombustivelClass(abastecimento.combustivel)}">
							${this.formatarCombustivel(abastecimento.combustivel)}
						</span>
					</td>
					<td>${litrosFormatado}L</td>
					<td>R$ ${valorFormatado}</td>
					<td title="${abastecimento.posto}">
						${abastecimento.posto.length > 15 ? abastecimento.posto.substring(0, 12) + '...' : abastecimento.posto}
					</td>
					<td>${abastecimento.km_abastecimento}</td>
					<td>
						<div style="display: flex; gap: 0.25rem; flex-wrap: nowrap;">
							<button class="btn-action btn-view" onclick="frotaSystem.verDetalhesAbastecimento('${abastecimento.id}')" title="Ver detalhes completos">
								👁️
							</button>
						</div>
					</td>
				</tr>
			`;
		}).join('');
	}

	// FUNÇÃO: Formatar informações do último abastecimento
	formatarUltimoAbastecimento(abastecimento) {
		const data = this.formatarDataDoBanco(abastecimento.data_abastecimento);
		const viatura = abastecimento.placa || 'N/A';
		const litros = parseFloat(abastecimento.litros).toFixed(1);
		const valor = parseFloat(abastecimento.valor_total).toFixed(2);
		const km = abastecimento.km_abastecimento;
		
		return `${data} - ${viatura} - ${litros}L - R$ ${valor} - KM: ${km}`;
	}
	
	
	// FUNÇÃO: Abrir modal para editar último abastecimento
	editarUltimoAbastecimento() {
		if (this.abastecimentos.length === 0) {
			alert('Nenhum abastecimento encontrado para editar!');
			return;
		}

		const ultimoAbastecimento = this.abastecimentos[0]; // O mais recente é o primeiro
		
		// Preencher o modal com os dados atuais
		document.getElementById('editarAbastecimentoId').value = ultimoAbastecimento.id;
		document.getElementById('editarKmAbastecimento').value = ultimoAbastecimento.km_abastecimento;
		document.getElementById('editarValorAbastecimento').value = ultimoAbastecimento.valor_total;
		
		// Preencher informações do abastecimento
		const info = this.formatarInfoAbastecimento(ultimoAbastecimento);
		document.getElementById('infoAbastecimento').innerHTML = info;
		
		// Mostrar o modal
		document.getElementById('modalEditarAbastecimento').style.display = 'flex';
	}

	// FUNÇÃO: Formatar informações detalhadas do abastecimento
	formatarInfoAbastecimento(abastecimento) {
		const data = this.formatarDataDoBanco(abastecimento.data_abastecimento);
		const hora = abastecimento.hora_abastecimento;
		const viatura = abastecimento.placa || 'N/A';
		const patrimonio = abastecimento.patrimonio || '';
		const motorista = abastecimento.nome_guerra || 'N/A';
		const combustivel = abastecimento.combustivel;
		const litros = parseFloat(abastecimento.litros).toFixed(1);
		const posto = abastecimento.posto;
		
		let viaturaInfo = viatura;
		if (patrimonio) {
			viaturaInfo = `${patrimonio} - ${viatura}`;
		}
		
		return `
			<strong>Data/Hora:</strong> ${data} às ${hora}<br>
			<strong>Viatura:</strong> ${viaturaInfo}<br>
			<strong>Motorista:</strong> ${motorista}<br>
			<strong>Combustível:</strong> ${combustivel}<br>
			<strong>Litros:</strong> ${litros}L<br>
			<strong>Posto:</strong> ${posto}
		`;
	}

	// FUNÇÃO: Fechar modal de edição
	fecharModalEditarAbastecimento() {
		document.getElementById('modalEditarAbastecimento').style.display = 'none';
	}

	// FUNÇÃO: Salvar edição do abastecimento
	async salvarEdicaoAbastecimento() {
		const id = document.getElementById('editarAbastecimentoId').value;
		const km = document.getElementById('editarKmAbastecimento').value;
		const valor = document.getElementById('editarValorAbastecimento').value;

		// Validações
		if (!km || km < 0) {
			alert('Por favor, informe um KM válido!');
			return;
		}

		if (!valor || valor <= 0) {
			alert('Por favor, informe um valor válido!');
			return;
		}

		try {
			// Encontrar o abastecimento no array local
			const abastecimentoIndex = this.abastecimentos.findIndex(a => a.id === id);
			if (abastecimentoIndex === -1) {
				alert('Abastecimento não encontrado!');
				return;
			}

			const abastecimentoOriginal = this.abastecimentos[abastecimentoIndex];
			
			// Calcular diferença no valor para ajustar o saldo da viatura
			const diferencaValor = parseFloat(valor) - parseFloat(abastecimentoOriginal.valor_total);
			
			// Atualizar no banco de dados
			const result = await DataService.updateAbastecimento(id, {
				km_abastecimento: parseInt(km),
				valor_total: parseFloat(valor)
			});

			if (result.success) {
				// Atualizar localmente
				this.abastecimentos[abastecimentoIndex].km_abastecimento = parseInt(km);
				this.abastecimentos[abastecimentoIndex].valor_total = parseFloat(valor);
				
				// Se houve alteração no valor, ajustar o saldo da viatura
				if (diferencaValor !== 0) {
					await this.ajustarSaldoViatura(abastecimentoOriginal.viatura_id, diferencaValor);
				}
				
				// Fechar modal e recarregar a página
				this.fecharModalEditarAbastecimento();
				this.loadAbastecimentoPage(document.getElementById('contentArea'));
				
				alert('Abastecimento atualizado com sucesso!');
			} else {
				alert('Erro ao atualizar abastecimento: ' + (result.message || 'Tente novamente.'));
			}
		} catch (error) {
			console.error('Erro ao salvar edição do abastecimento:', error);
			alert('Erro ao atualizar abastecimento. Tente novamente.');
		}
	}

	// FUNÇÃO: Ajustar saldo da viatura quando o valor do abastecimento é alterado
	async ajustarSaldoViatura(viaturaId, diferencaValor) {
		try {
			const viatura = this.viaturas.find(v => v.id === viaturaId);
			if (!viatura) {
				console.error('Viatura não encontrada para ajuste de saldo');
				return;
			}

			// Calcular novo saldo (subtrai a diferença - se aumentou o valor, diminui o saldo)
			const novoSaldo = (viatura.saldo || 0) - diferencaValor;
			
			// Atualizar no banco
			await DataService.updateViatura(viaturaId, {
				...viatura,
				saldo: novoSaldo
			});

			// Atualizar localmente
			viatura.saldo = novoSaldo;
			
			console.log(`Saldo da viatura ${viatura.placa} ajustado em R$ ${diferencaValor.toFixed(2)}. Novo saldo: R$ ${novoSaldo.toFixed(2)}`);
		} catch (error) {
			console.error('Erro ao ajustar saldo da viatura:', error);
		}
	}

	// FUNÇÃO: Formatar tipo de combustível
	formatarCombustivel(combustivel) {
		const combustivelMap = {
			'GASOLINA': 'Gasolina',
			'GASOLINA_ADITIVADA': 'Gas. Aditivada',
			'ETANOL': 'Etanol',
			'DIESEL': 'Diesel',
			'DIESEL_S10': 'Diesel S10',
			'FLEX': 'Flex'
		};
		return combustivelMap[combustivel] || combustivel;
	}

	// FUNÇÃO: Obter classe CSS para o combustível
	getCombustivelClass(combustivel) {
		switch(combustivel) {
			case 'GASOLINA':
				return 'status-gasolina';
			case 'GASOLINA_ADITIVADA':
				return 'status-gasolina-aditivada';
			case 'ETANOL':
				return 'status-etanol';
			case 'DIESEL':
				return 'status-diesel';
			case 'DIESEL_S10':
				return 'status-diesel-s10';
			default:
				return 'status-pendente';
		}
	}

// FUNÇÃO: Filtrar abastecimentos (ATUALIZADA PARA GARANTIR DADOS DOS MOTORISTAS)
filtrarAbastecimentos() {
    const periodo = document.getElementById('filtroPeriodoAbastecimentos').value;
    const combustivel = document.getElementById('filtroCombustivel').value;
    const busca = document.getElementById('filtroBuscaAbastecimentos').value.toLowerCase();
    
    // Garantir que os dados estejam carregados
    if (this.viaturas.length === 0 || this.motoristas.length === 0) {
        console.warn('⚠️ Dados de viaturas ou motoristas não carregados. Tentando recarregar...');
        this.carregarDadosIniciais().then(() => {
            // Após carregar, executar o filtro novamente
            this.executarFiltroAbastecimentos(periodo, combustivel, busca);
        });
        return;
    }
    
    this.executarFiltroAbastecimentos(periodo, combustivel, busca);
}

	// NOVA FUNÇÃO AUXILIAR: Executar o filtro de abastecimentos
	executarFiltroAbastecimentos(periodo, combustivel, busca) {
		// Usar data atual do sistema local SEM CONVERSÕES UTC
		const hojeSistema = new Date();
		const ano = hojeSistema.getFullYear();
		const mes = String(hojeSistema.getMonth() + 1).padStart(2, '0');
		const dia = String(hojeSistema.getDate()).padStart(2, '0');
		const hojeStr = `${ano}-${mes}-${dia}`;
		
		let abastecimentosFiltrados = this.abastecimentos;

		// Filtrar por período usando data do sistema DIRETAMENTE
		if (periodo !== 'todos') {
			switch(periodo) {
				case 'hoje':
					abastecimentosFiltrados = abastecimentosFiltrados.filter(abastecimento => 
						abastecimento.data_abastecimento === hojeStr
					);
					break;
				case 'ontem':
					const ontem = new Date(hojeSistema);
					ontem.setDate(hojeSistema.getDate() - 1);
					const ontemAno = ontem.getFullYear();
					const ontemMes = String(ontem.getMonth() + 1).padStart(2, '0');
					const ontemDia = String(ontem.getDate()).padStart(2, '0');
					const ontemStr = `${ontemAno}-${ontemMes}-${ontemDia}`;
					
					abastecimentosFiltrados = abastecimentosFiltrados.filter(abastecimento => 
						abastecimento.data_abastecimento === ontemStr
					);
					break;
				case 'semana':
					const inicioSemana = new Date(hojeSistema);
					inicioSemana.setDate(hojeSistema.getDate() - hojeSistema.getDay());
					inicioSemana.setHours(0, 0, 0, 0);
					
					abastecimentosFiltrados = abastecimentosFiltrados.filter(abastecimento => {
						const dataAbastecimento = new Date(abastecimento.data_abastecimento + 'T00:00:00');
						return dataAbastecimento >= inicioSemana;
					});
					break;
				case 'mes':
					const inicioMes = new Date(hojeSistema.getFullYear(), hojeSistema.getMonth(), 1);
					inicioMes.setHours(0, 0, 0, 0);
					
					abastecimentosFiltrados = abastecimentosFiltrados.filter(abastecimento => {
						const dataAbastecimento = new Date(abastecimento.data_abastecimento + 'T00:00:00');
						return dataAbastecimento >= inicioMes;
					});
					break;
				case 'especifico':
					const dataEspecifica = document.getElementById('filtroDataEspecificaAbastecimentos').value;
					if (dataEspecifica) {
						abastecimentosFiltrados = abastecimentosFiltrados.filter(abastecimento => 
							abastecimento.data_abastecimento === dataEspecifica
						);
					}
					break;
			}
		}

		// Filtrar por combustível
		if (combustivel !== 'todos') {
			abastecimentosFiltrados = abastecimentosFiltrados.filter(abastecimento => 
				abastecimento.combustivel === combustivel
			);
		}

		// Filtrar por busca
		if (busca) {
			abastecimentosFiltrados = abastecimentosFiltrados.filter(abastecimento => {
				const viatura = this.viaturas.find(v => v.id === abastecimento.viatura_id);
				const patrimonio = viatura ? viatura.patrimonio.toLowerCase() : '';
				const placa = viatura ? viatura.placa.toLowerCase() : '';
				
				// Buscar dados do motorista
				const motorista = this.motoristas.find(m => m.id === abastecimento.motorista_id);
				const nomeGuerra = motorista ? motorista.nome_guerra.toLowerCase() : '';
				const matricula = motorista ? motorista.matricula.toLowerCase() : '';
				
				return patrimonio.includes(busca) ||
					   placa.includes(busca) ||
					   abastecimento.posto.toLowerCase().includes(busca) ||
					   nomeGuerra.includes(busca) ||
					   matricula.includes(busca);
			});
		}

		// Verificar se encontrou dados para exibir
		console.log(`🔍 Abastecimentos filtrados: ${abastecimentosFiltrados.length}`);
		console.log(`🔍 Total de viaturas: ${this.viaturas.length}`);
		console.log(`🔍 Total de motoristas: ${this.motoristas.length}`);

		// Atualizar a tabela
		const listaHTML = this.gerarListaAbastecimentos(abastecimentosFiltrados);
		document.getElementById('listaAbastecimentos').innerHTML = listaHTML;

		// Atualizar contadores
		this.atualizarContadoresAbastecimentos(abastecimentosFiltrados);

		// Configurar tooltips novamente
		this.aplicarTooltipsTabela();
	}

	// FUNÇÃO AUXILIAR: Formatar data para YYYY-MM-DD
	formatarDataParaYYYYMMDD(date) {
		if (!date) return '';
		const dataObj = date instanceof Date ? date : new Date(date);
		const ano = dataObj.getFullYear();
		const mes = String(dataObj.getMonth() + 1).padStart(2, '0');
		const dia = String(dataObj.getDate()).padStart(2, '0');
		return `${ano}-${mes}-${dia}`;
	}

	// FUNÇÃO: Atualizar contadores de abastecimentos
	atualizarContadoresAbastecimentos(abastecimentosFiltrados = null) {
		const abastecimentos = abastecimentosFiltrados || this.abastecimentos;
		
		document.querySelector('.total-abastecimentos').textContent = abastecimentos.length;
		document.querySelector('.valor-total-abastecimentos').textContent = 
			'R$ ' + this.calcularValorTotalAbastecimentos(abastecimentos);
		document.querySelector('.litros-total-abastecimentos').textContent = 
			this.calcularLitrosTotalAbastecimentos(abastecimentos) + 'L';
		document.querySelector('.media-litro-abastecimentos').textContent = 
			'R$ ' + this.calcularMediaPorLitro(abastecimentos);
	}

	// FUNÇÃO: Calcular valor total dos abastecimentos
	calcularValorTotalAbastecimentos(abastecimentos = null) {
		const abs = abastecimentos || this.abastecimentos;
		const total = abs.reduce((sum, abastecimento) => 
			sum + parseFloat(abastecimento.valor_total), 0
		);
		return total.toFixed(2);
	}

	// FUNÇÃO: Calcular litros total dos abastecimentos
	calcularLitrosTotalAbastecimentos(abastecimentos = null) {
		const abs = abastecimentos || this.abastecimentos;
		const total = abs.reduce((sum, abastecimento) => 
			sum + parseFloat(abastecimento.litros), 0
		);
		return total.toFixed(1);
	}

	// FUNÇÃO: Calcular média por litro
	calcularMediaPorLitro(abastecimentos = null) {
		const abs = abastecimentos || this.abastecimentos;
		if (abs.length === 0) return '0.00';
		
		const valorTotal = abs.reduce((sum, abastecimento) => 
			sum + parseFloat(abastecimento.valor_total), 0
		);
		const litrosTotal = abs.reduce((sum, abastecimento) => 
			sum + parseFloat(abastecimento.litros), 0
		);
		
		if (litrosTotal === 0) return '0.00';
		
		return (valorTotal / litrosTotal).toFixed(2);
	}

	// FUNÇÃO: Limpar filtros
	limparFiltrosAbastecimentos() {
		document.getElementById('filtroPeriodoAbastecimentos').value = 'todos';
		document.getElementById('filtroCombustivel').value = 'todos';
		document.getElementById('filtroBuscaAbastecimentos').value = '';
		document.getElementById('dataEspecificaAbastecimentosContainer').style.display = 'none';
		
		this.filtrarAbastecimentos();
	}

	// FUNÇÃO: Ver detalhes completos do abastecimento em nova guia
	verDetalhesAbastecimento(abastecimentoId) {
		const abastecimento = this.abastecimentos.find(a => a.id === abastecimentoId);
		if (!abastecimento) {
			alert('Abastecimento não encontrado!');
			return;
		}

		const viatura = this.viaturas.find(v => v.id === abastecimento.viatura_id);
		
		// Criar uma nova aba com os detalhes completos
		const novaAba = window.open('', '_blank');
		novaAba.document.write(`
			<!DOCTYPE html>
			<html lang="pt-BR">
			<head>
				<meta charset="UTF-8">
				<meta name="viewport" content="width=device-width, initial-scale=1.0">
				<title>Detalhes do Abastecimento - ${viatura?.patrimonio || 'N/E'}</title>
				<style>
					body {
						font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
						line-height: 1.6;
						color: #333;
						background-color: #f8f9fa;
						margin: 0;
						padding: 20px;
					}
					.container {
						max-width: 800px;
						margin: 0 auto;
						background: white;
						padding: 2rem;
						border-radius: 12px;
						box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
					}
					h1 {
						color: #1e3c72;
						margin-bottom: 1.5rem;
						text-align: center;
						border-bottom: 2px solid #f0f0f0;
						padding-bottom: 0.5rem;
					}
					.section {
						margin-bottom: 2rem;
						padding: 1.5rem;
						background: #f8f9fa;
						border-radius: 8px;
						border-left: 4px solid #1e3c72;
					}
					.section h2 {
						color: #1e3c72;
						margin-top: 0;
						margin-bottom: 1rem;
						font-size: 1.2rem;
					}
					.info-grid {
						display: grid;
						grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
						gap: 1rem;
					}
					.info-item {
						display: flex;
						flex-direction: column;
					}
					.info-label {
						font-weight: 600;
						color: #666;
						font-size: 0.9rem;
						margin-bottom: 0.25rem;
					}
					.info-value {
						font-size: 1rem;
						color: #333;
					}
					.combustivel-badge {
						padding: 0.25rem 0.5rem;
						border-radius: 12px;
						font-size: 0.8rem;
						font-weight: 500;
						display: inline-block;
					}
					.combustivel-gasolina {
						background: #fee2e2;
						color: #991b1b;
					}
					.combustivel-diesel {
						background: #dbeafe;
						color: #1e40af;
					}
					.combustivel-etanol {
						background: #f0fdf4;
						color: #166534;
					}
					.print-btn {
						background: #1e3c72;
						color: white;
						border: none;
						padding: 12px 24px;
						border-radius: 8px;
						cursor: pointer;
						font-size: 1rem;
						margin-top: 1rem;
						display: block;
						width: 100%;
					}
					.print-btn:hover {
						background: #2a5298;
					}
					@media print {
						body { background: white; }
						.container { box-shadow: none; }
						.print-btn { display: none; }
					}
				</style>
			</head>
			<body>
				<div class="container">
					<h1>⛽ Detalhes Completos do Abastecimento</h1>
					
					<div class="section">
						<h2>🚗 Dados da Viatura</h2>
						<div class="info-grid">
							<div class="info-item">
								<span class="info-label">Patrimônio</span>
								<span class="info-value">${viatura?.patrimonio || 'N/E'}</span>
							</div>
							<div class="info-item">
								<span class="info-label">Placa</span>
								<span class="info-value">${viatura?.placa || 'N/E'}</span>
							</div>
							<div class="info-item">
								<span class="info-label">Modelo</span>
								<span class="info-value">${viatura?.modelo || 'N/E'}</span>
							</div>
							<div class="info-item">
								<span class="info-label">Tipo</span>
								<span class="info-value">${viatura?.tipo || 'N/E'}</span>
							</div>
						</div>
					</div>

					<div class="section">
						<h2>📅 Dados do Abastecimento</h2>
						<div class="info-grid">
							<div class="info-item">
								<span class="info-label">Data</span>
								<span class="info-value">${this.formatarDataDoBanco(abastecimento.data_abastecimento)}</span>
							</div>
							<div class="info-item">
								<span class="info-label">Hora</span>
								<span class="info-value">${abastecimento.hora_abastecimento}</span>
							</div>
							<div class="info-item">
								<span class="info-label">Quilometragem</span>
								<span class="info-value">${abastecimento.km_abastecimento} km</span>
							</div>
							<div class="info-item">
								<span class="info-label">Posto</span>
								<span class="info-value">${abastecimento.posto}</span>
							</div>
						</div>
					</div>

					<div class="section">
						<h2>⛽ Dados do Combustível</h2>
						<div class="info-grid">
							<div class="info-item">
								<span class="info-label">Tipo de Combustível</span>
								<span class="combustivel-badge ${this.getCombustivelClass(abastecimento.combustivel)}">
									${this.formatarCombustivel(abastecimento.combustivel)}
								</span>
							</div>
							<div class="info-item">
								<span class="info-label">Quantidade (Litros)</span>
								<span class="info-value">${parseFloat(abastecimento.litros).toFixed(1)}L</span>
							</div>
							<div class="info-item">
								<span class="info-label">Valor Total</span>
								<span class="info-value">R$ ${parseFloat(abastecimento.valor_total).toFixed(2)}</span>
							</div>
							<div class="info-item">
								<span class="info-label">Preço por Litro</span>
								<span class="info-value">R$ ${(parseFloat(abastecimento.valor_total) / parseFloat(abastecimento.litros)).toFixed(2)}</span>
							</div>
						</div>
					</div>

					<div class="section">
						<h2>📊 Informações Adicionais</h2>
						<div class="info-grid">
							<div class="info-item">
								<span class="info-label">Data do Registro</span>
								<span class="info-value">${new Date(abastecimento.created_at || abastecimento.timestamp).toLocaleString('pt-BR')}</span>
							</div>
							<div class="info-item">
								<span class="info-label">Saldo Anterior da Viatura</span>
								<span class="info-value">R$ ${(viatura?.saldo + parseFloat(abastecimento.valor_total)).toFixed(2)}</span>
							</div>
							<div class="info-item">
								<span class="info-label">Saldo Atual da Viatura</span>
								<span class="info-value">R$ ${viatura?.saldo?.toFixed(2) || '0.00'}</span>
							</div>
						</div>
					</div>

					<button class="print-btn" onclick="window.print()">🖨️ Imprimir Detalhes</button>
				</div>
			</body>
			</html>
		`);
		novaAba.document.close();
	}

	// FUNÇÃO: Exportar relatório de abastecimentos para PDF
	async exportarRelatorioAbastecimentos(tipo) {
		const periodo = document.getElementById('filtroPeriodoAbastecimentos').value;
		const combustivel = document.getElementById('filtroCombustivel').value;
		const busca = document.getElementById('filtroBuscaAbastecimentos').value;
		
		const periodoTexto = document.getElementById('filtroPeriodoAbastecimentos').options[document.getElementById('filtroPeriodoAbastecimentos').selectedIndex].text;
		const combustivelTexto = document.getElementById('filtroCombustivel').options[document.getElementById('filtroCombustivel').selectedIndex].text;
		
		// Obter abastecimentos filtrados
		let abastecimentosFiltrados = this.filtrarAbastecimentosParaExport(periodo, combustivel, busca);
		
		const nomeArquivo = `Relatorio_Abastecimentos_${this.obterDataAtualFormatada()}`;
		
		if (tipo === 'pdf') {
			await this.exportarAbastecimentosParaPDF(abastecimentosFiltrados, periodoTexto, combustivelTexto, busca, nomeArquivo);
		}
	}

	// FUNÇÃO AUXILIAR: Filtrar abastecimentos para exportação (ATUALIZADA PARA USAR DADOS DIRETOS DO BANCO)
	filtrarAbastecimentosParaExport(periodo, combustivel, busca) {
		// Usar data atual do sistema local SEM CONVERSÕES UTC
		const hojeSistema = new Date();
		const ano = hojeSistema.getFullYear();
		const mes = String(hojeSistema.getMonth() + 1).padStart(2, '0');
		const dia = String(hojeSistema.getDate()).padStart(2, '0');
		const hojeStr = `${ano}-${mes}-${dia}`;
		
		let abastecimentosFiltrados = this.abastecimentos;

		// Filtrar por período
		if (periodo !== 'todos') {
			switch(periodo) {
				case 'hoje':
					abastecimentosFiltrados = abastecimentosFiltrados.filter(abastecimento => 
						abastecimento.data_abastecimento === hojeStr
					);
					break;
				case 'ontem':
					const ontem = new Date(hojeSistema);
					ontem.setDate(hojeSistema.getDate() - 1);
					const ontemStr = this.formatarDataParaYYYYMMDD(ontem);
					abastecimentosFiltrados = abastecimentosFiltrados.filter(abastecimento => 
						abastecimento.data_abastecimento === ontemStr
					);
					break;
				case 'semana':
					const inicioSemana = new Date(hojeSistema);
					inicioSemana.setDate(hojeSistema.getDate() - hojeSistema.getDay());
					inicioSemana.setHours(0, 0, 0, 0);
					
					abastecimentosFiltrados = abastecimentosFiltrados.filter(abastecimento => {
						const dataAbastecimento = new Date(abastecimento.data_abastecimento + 'T00:00:00');
						return dataAbastecimento >= inicioSemana;
					});
					break;
				case 'mes':
					const inicioMes = new Date(hojeSistema.getFullYear(), hojeSistema.getMonth(), 1);
					inicioMes.setHours(0, 0, 0, 0);
					
					abastecimentosFiltrados = abastecimentosFiltrados.filter(abastecimento => {
						const dataAbastecimento = new Date(abastecimento.data_abastecimento + 'T00:00:00');
						return dataAbastecimento >= inicioMes;
					});
					break;
				case 'especifico':
					const dataEspecifica = document.getElementById('filtroDataEspecificaAbastecimentos')?.value;
					if (dataEspecifica) {
						abastecimentosFiltrados = abastecimentosFiltrados.filter(abastecimento => 
							abastecimento.data_abastecimento === dataEspecifica
						);
					}
					break;
			}
		}

		// Filtrar por combustível
		if (combustivel !== 'todos') {
			abastecimentosFiltrados = abastecimentosFiltrados.filter(abastecimento => 
				abastecimento.combustivel === combustivel
			);
		}

		// Filtrar por busca
		if (busca) {
			const buscaLower = busca.toLowerCase();
			abastecimentosFiltrados = abastecimentosFiltrados.filter(abastecimento => {
				const viatura = this.viaturas.find(v => v.id === abastecimento.viatura_id);
				const patrimonio = viatura ? viatura.patrimonio.toLowerCase() : '';
				const placa = viatura ? viatura.placa.toLowerCase() : '';
				
				// Buscar dados do motorista
				const motorista = this.motoristas.find(m => m.id === abastecimento.motorista_id);
				const nomeGuerra = motorista ? motorista.nome_guerra.toLowerCase() : '';
				const matricula = motorista ? motorista.matricula.toLowerCase() : '';
				
				return patrimonio.includes(buscaLower) ||
					   placa.includes(buscaLower) ||
					   abastecimento.posto.toLowerCase().includes(buscaLower) ||
					   nomeGuerra.includes(buscaLower) ||
					   matricula.includes(buscaLower);
			});
		}

		return abastecimentosFiltrados;
	}

	// FUNÇÃO: Exportar abastecimentos para PDF (ATUALIZADA COM MOTORISTA)
	async exportarAbastecimentosParaPDF(abastecimentosFiltrados, periodoTexto, combustivelTexto, buscaTexto, nomeArquivo) {
		// Ordenar por data mais recente
		const abastecimentosOrdenados = [...abastecimentosFiltrados].sort((a, b) => 
			new Date(b.data_abastecimento) - new Date(a.data_abastecimento)
		);

		let tabelaHTML = '';

		if (abastecimentosOrdenados.length === 0) {
			tabelaHTML = `
				<div style="text-align: center; padding: 2rem; color: #666; font-style: italic;">
					Nenhum abastecimento encontrado para os filtros selecionados
				</div>
			`;
		} else {
			tabelaHTML = `
				<table style="width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 9px;">
					<thead>
						<tr>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Data</th>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Hora</th>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Viatura</th>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Placa</th>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Motorista</th>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Matrícula</th>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Combustível</th>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Litros</th>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Valor (R$)</th>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Posto</th>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">KM</th>
						</tr>
					</thead>
					<tbody>
			`;
			
			abastecimentosOrdenados.forEach(abastecimento => {
				const viatura = this.viaturas.find(v => v.id === abastecimento.viatura_id);
				const patrimonio = viatura ? viatura.patrimonio : 'N/E';
				const placa = viatura ? viatura.placa : 'N/E';
				
				// Buscar dados do motorista
				const motorista = this.motoristas.find(m => m.id === abastecimento.motorista_id);
				const nomeGuerra = motorista ? motorista.nome_guerra || motorista.nomeGuerra : 'N/E';
				const matricula = motorista ? motorista.matricula : 'N/E';

				tabelaHTML += `
					<tr>
						<td style="border: 1px solid #ddd; padding: 6px;">${this.formatarDataDoBanco(abastecimento.data_abastecimento)}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${abastecimento.hora_abastecimento}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${patrimonio}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${placa}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${nomeGuerra}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${matricula}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${this.formatarCombustivel(abastecimento.combustivel)}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${parseFloat(abastecimento.litros).toFixed(1)}L</td>
						<td style="border: 1px solid #ddd; padding: 6px;">R$ ${parseFloat(abastecimento.valor_total).toFixed(2)}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${abastecimento.posto}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${abastecimento.km_abastecimento}</td>
					</tr>
				`;
			});
			
			tabelaHTML += `</tbody></table>`;
		}

		const htmlContent = `
			<div style="font-family: Arial, sans-serif; margin: 15px;">
				<div style="text-align: center; margin-bottom: 20px; border-bottom: 2px solid #1e3c72; padding-bottom: 10px;">
					<h1 style="color: #1e3c72; margin: 0; font-size: 24px;">RELATÓRIO DE ABASTECIMENTOS</h1>
					<h2 style="color: #2a5298; margin: 5px 0; font-size: 18px;">Polícia Militar de Pernambuco</h2>
					<h3 style="color: #666; margin: 5px 0; font-size: 14px;">4° BPM - Batalhão Barreto de Menezes</h3>
				</div>
				
				<div style="margin-bottom: 20px; background: #f8f9fa; padding: 15px; border-radius: 8px; border-left: 4px solid #1e3c72;">
					<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; font-size: 12px;">
						<div>
							<strong>Data do Relatório:</strong> ${new Date().toLocaleDateString('pt-BR')}
						</div>
						<div>
							<strong>Período:</strong> ${periodoTexto}
						</div>
						<div>
							<strong>Combustível:</strong> ${combustivelTexto}
						</div>
						<div>
							<strong>Busca:</strong> ${buscaTexto || 'Nenhuma'}
						</div>
						<div>
							<strong>Total de Abastecimentos:</strong> ${abastecimentosOrdenados.length}
						</div>
					</div>
				</div>
				
				<div style="margin-bottom: 15px;">
					<h3 style="color: #1e3c72; margin-bottom: 10px; font-size: 16px;">RESUMO ESTATÍSTICO</h3>
					<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin-bottom: 15px;">
						<div style="background: #e0e7ff; padding: 10px; border-radius: 6px; text-align: center;">
							<div style="font-size: 12px; color: #666;">Valor Total</div>
							<div style="font-size: 18px; font-weight: bold; color: #3730a3;">R$ ${this.calcularValorTotalAbastecimentos(abastecimentosOrdenados)}</div>
						</div>
						<div style="background: #fef3c7; padding: 10px; border-radius: 6px; text-align: center;">
							<div style="font-size: 12px; color: #666;">Litros Total</div>
							<div style="font-size: 18px; font-weight: bold; color: #d97706;">${this.calcularLitrosTotalAbastecimentos(abastecimentosOrdenados)}L</div>
						</div>
						<div style="background: #d1fae5; padding: 10px; border-radius: 6px; text-align: center;">
							<div style="font-size: 12px; color: #666;">Média por Litro</div>
							<div style="font-size: 18px; font-weight: bold; color: #065f46;">R$ ${this.calcularMediaPorLitro(abastecimentosOrdenados)}</div>
						</div>
					</div>
				</div>
				
				<h3 style="color: #1e3c72; margin-bottom: 10px; font-size: 16px;">DETALHES DOS ABASTECIMENTOS</h3>
				${tabelaHTML}
				
				<div style="margin-top: 30px; padding-top: 15px; border-top: 1px solid #ddd; font-size: 10px; color: #666;">
					<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 10px;">
						<div>
							<strong>Emitido por:</strong> Sistema de Gerenciamento de Frota - PMPE<br>
							<strong>Versão:</strong> 1.1<br>
							<strong>Data/Hora:</strong> ${new Date().toLocaleString('pt-BR')}
						</div>
						<div>
							<strong>Unidade:</strong> Dinter-I/4° BPM<br>
							<strong>Local:</strong> Caruaru - PE<br>
							<strong>Contato:</strong> viaturas4bpm@hotmail.com
						</div>
					</div>
				</div>
			</div>
		`;
		
		const printWindow = window.open('', '_blank');
		printWindow.document.write(`
			<!DOCTYPE html>
			<html>
				<head>
					<title>${nomeArquivo}</title>
					<style>
						body { 
							margin: 0; 
							padding: 0;
							font-family: Arial, sans-serif;
							background: white;
						}
						@media print {
							body { margin: 10px; }
							table { font-size: 8px !important; }
							th, td { padding: 4px 5px !important; }
							@page {
								size: landscape;
								margin: 10mm;
							}
						}
					</style>
				</head>
				<body>
					${htmlContent}
					<script>
						setTimeout(() => {
							window.print();
						}, 500);
					</script>
				</body>
			</html>
		`);
		printWindow.document.close();
	}


	async carregarDadosIniciais() {
		try {
			// Carregar todas as entidades do SQLite
			const [
				motoristasData, 
				viaturasData, 
				registrosUsoData, 
				avariasData, 
				abastecimentosData, 
				emprestimosData
			] = await Promise.all([
				DataService.getMotoristas(),
				DataService.getViaturas(),
				DataService.getUsoViaturas(),
				DataService.getAvarias(),
				DataService.getAbastecimentos(),
				DataService.getEmprestimos()
			]);

			// Atribuir aos arrays locais - MANTER AS DATAS COMO STRINGS
			this.motoristas = motoristasData || [];
			this.viaturas = viaturasData || [];
			this.registrosUso = registrosUsoData || [];
			this.avarias = avariasData || [];
			this.abastecimentos = abastecimentosData || [];
			this.emprestimos = emprestimosData || [];

			console.log('✅ Dados carregados do SQLite com sucesso');
			
			// Debug: verificar datas carregadas
			console.log('🔍 Amostra de datas carregadas:');
			if (this.abastecimentos.length > 0) {
				console.log('Abastecimento mais recente:', {
					data_original: this.abastecimentos[0].data_abastecimento,
					tipo: typeof this.abastecimentos[0].data_abastecimento
				});
			}
			
		} catch (error) {
			console.error('Erro ao carregar dados do SQLite:', error);
			// Manter arrays vazios em caso de erro
		}
	}

	// FUNÇÃO: Formatar data sem fuso (já ajustada para UTC-3)
	formatarDataSemFuso(dataString) {
		if (!dataString) {
			// Usar data atual do sistema
			const hoje = new Date();
			const dia = String(hoje.getDate()).padStart(2, '0');
			const mes = String(hoje.getMonth() + 1).padStart(2, '0');
			const ano = hoje.getFullYear();
			return `${dia}/${mes}/${ano}`;
		}
		
		// Se já é uma string no formato YYYY-MM-DD, formatar diretamente
		if (typeof dataString === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dataString)) {
			const [ano, mes, dia] = dataString.split('-');
			return `${dia}/${mes}/${ano}`;
		}
		
		// Fallback: tentar converter usando data do sistema como referência
		try {
			const data = new Date(dataString);
			const dia = String(data.getDate()).padStart(2, '0');
			const mes = String(data.getMonth() + 1).padStart(2, '0');
			const ano = data.getFullYear();
			return `${dia}/${mes}/${ano}`;
		} catch (error) {
			console.error('Erro ao formatar data:', error, dataString);
			// Fallback para data atual do sistema
			const hoje = new Date();
			const dia = String(hoje.getDate()).padStart(2, '0');
			const mes = String(hoje.getMonth() + 1).padStart(2, '0');
			const ano = hoje.getFullYear();
			return `${dia}/${mes}/${ano}`;
		}
	}
		
	// FUNÇÃO: Formatar data e hora do banco
	formatarDataHoraDoBanco(dataString, horaString) {
		// Usar data/hora atual do sistema como fallback
		let data;
		
		if (!dataString) {
			data = new Date();
			const dataFormatada = this.formatarDataDoBanco(data);
			
			// Se não tiver hora fornecida, usar hora atual do sistema
			if (!horaString) {
				const horas = String(data.getHours()).padStart(2, '0');
				const minutos = String(data.getMinutes()).padStart(2, '0');
				return `${dataFormatada} ${horas}:${minutos}`;
			}
			
			return `${dataFormatada} ${horaString}`;
		}
		
		const dataFormatada = this.formatarDataDoBanco(dataString);
		return horaString ? `${dataFormatada} ${horaString}` : dataFormatada;
	}

	// FUNÇÃO: Formatar data e hora sem fuso (UTC-3)
	formatarDataHoraSemFuso(dataString, horaString) {
		if (!dataString) {
			// Usar data e hora atuais do sistema
			const agora = new Date();
			const dataFormatada = this.formatarDataSemFuso(null);
			const horas = String(agora.getHours()).padStart(2, '0');
			const minutos = String(agora.getMinutes()).padStart(2, '0');
			return `${dataFormatada} ${horas}:${minutos}`;
		}
		
		const dataFormatada = this.formatarDataSemFuso(dataString);
		return horaString ? `${dataFormatada} ${horaString}` : dataFormatada;
	}

	// FUNÇÃO: Obter data para exibição em tabelas (UTC-3)
	obterDataParaExibicao(dataString) {
		// Simplificar: usar a função existente que já usa data do sistema
		return this.formatarDataSemFuso(dataString);
	}
	
	
    // NOVA FUNÇÃO: Configurar eventos do modal
    setupModalEvents() {
        // Configurar evento de submit do formulário do modal
        document.addEventListener('click', (e) => {
            if (e.target && e.target.id === 'btnSalvarFecharMapa') {
                e.preventDefault();
                this.fecharMapa();
            }
        });

        // Configurar evento de submit do formulário
        const formFecharMapa = document.getElementById('formFecharMapa');
        if (formFecharMapa) {
            formFecharMapa.addEventListener('submit', (e) => {
                e.preventDefault();
                this.fecharMapa();
            });
        }
    }

    setupMobileMenu() {
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navMenu = document.getElementById('navMenu');
        
        if (mobileMenuBtn && navMenu) {
            mobileMenuBtn.addEventListener('click', function() {
                navMenu.classList.toggle('active');
                this.innerHTML = navMenu.classList.contains('active') ? 
                    '✕' : '☰';
            });

            // Fechar menu ao clicar em um link
            navMenu.addEventListener('click', function(e) {
                if (e.target.tagName === 'A') {
                    navMenu.classList.remove('active');
                    mobileMenuBtn.innerHTML = '☰';
                }
            });

            // Fechar menu ao clicar fora
            document.addEventListener('click', function(e) {
                if (!e.target.closest('.main-nav') && !e.target.closest('.mobile-menu-btn')) {
                    navMenu.classList.remove('active');
                    if (mobileMenuBtn) mobileMenuBtn.innerHTML = '☰';
                }
            });
        }
    }

    setupHomeButton() {
        const homeBtn = document.getElementById('homeBtn');
        if (homeBtn) {
            homeBtn.addEventListener('click', function() {
                window.location.href = 'dashboard.html';
            });
        }
    }

	// ATUALIZAR showAdminCards()
	showAdminCards() {
		const user = auth.getCurrentUser();
		if (user && user.isAdmin) {
			const adminCards = ['adminCard1', 'adminCard2', 'adminCard3', 'adminCard4', 'adminCard5', 'adminCard6', 'adminCard7'];
			adminCards.forEach(cardId => {
				const card = document.getElementById(cardId);
				if (card) card.style.display = 'block';
			});
		}
	}

    loadUserInfo() {
        const user = auth.getCurrentUser();
        if (user) {
            const userNameElement = document.getElementById('userName');
            if (userNameElement) {
                userNameElement.textContent = `${user.graduacao} ${user.nomeGuerra || user.nome}`;
            }

            // Mostrar/ocultar menu admin
            const adminMenu = document.getElementById('adminMenu');
            if (adminMenu && user.isAdmin) {
                adminMenu.style.display = 'block';
            }
        }
    }

    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.target.getAttribute('data-page');
                this.loadPage(page);
                
                // Atualizar navegação ativa
                navLinks.forEach(l => l.classList.remove('active'));
                e.target.classList.add('active');

                // Fechar menu mobile após clique
                const navMenu = document.getElementById('navMenu');
                const mobileMenuBtn = document.getElementById('mobileMenuBtn');
                if (navMenu && mobileMenuBtn) {
                    navMenu.classList.remove('active');
                    mobileMenuBtn.innerHTML = '☰';
                }
            });
        });
    }

	loadPage(page) {
		const contentArea = document.getElementById('contentArea');
		if (!contentArea) return;

		// Mostrar loading
		contentArea.innerHTML = '<div class="loading" style="text-align: center; padding: 2rem;">Carregando...</div>';
		
		setTimeout(() => {
			switch(page) {
				case 'uso_viatura':
					this.loadUsoViaturaPage(contentArea);
					break;
				case 'abastecimento':
					this.loadAbastecimentoPage(contentArea);
					break;
				case 'avaria':
					this.loadAvariaPage(contentArea);
					break;
				case 'cadastro_motorista':
					if (this.checkAdminAccess()) {
						this.loadCadastroMotoristaPage(contentArea);
					}
					break;
				case 'cadastro_viatura':
					if (this.checkAdminAccess()) {
						this.loadCadastroViaturaPage(contentArea);
					}
					break;
				case 'emprestimo_viatura':
					if (this.checkAdminAccess()) {
						this.loadEmprestimoViaturaPage(contentArea);
					}
					break;
				case 'saldo_combustivel':
					if (this.checkAdminAccess()) {
						this.loadSaldoCombustivelPage(contentArea);
					}
					break;
				case 'viaturas_ativas':
					if (this.checkAdminAccess()) {
						this.loadViaturasAtivasPage(contentArea);
					}
					break;
				case 'visualizar_avarias':
					if (this.checkAdminAccess()) {
						this.loadVisualizarAvariasPage(contentArea);
					}
					break;
				case 'visualizar_abastecimentos':
					if (this.checkAdminAccess()) {
						this.loadVisualizarAbastecimentosPage(contentArea);
					}
					break;
				default:
					this.loadHomePage(contentArea);
			}
			
			// Verificar e mostrar notificação de registro em aberto (exceto na página de uso)
			if (page !== 'uso_viatura') {
				setTimeout(() => {
					this.adicionarNotificacaoRegistroAberto();
				}, 1000);
			}
		}, 300);
	}

    loadHomePage(container) {
        container.innerHTML = `
            <div class="page-content fade-in">
                <div class="cards-grid">
                    <div class="card" onclick="frotaSystem.loadPage('uso_viatura')" style="cursor: pointer;">
                        <h3>🚗 Uso de Viatura</h3>
                        <p>Registrar uso de viaturas para missões</p>
                    </div>
                    <div class="card" onclick="frotaSystem.loadPage('abastecimento')" style="cursor: pointer;">
                        <h3>⛽ Abastecimento</h3>
                        <p>Registrar abastecimentos das viaturas</p>
                    </div>
                    <div class="card" onclick="frotaSystem.loadPage('avaria')" style="cursor: pointer;">
                        <h3>🔧 Comunicação de Avaria</h3>
                        <p>Reportar problemas nas viaturas</p>
                    </div>
                    <div class="card" onclick="frotaSystem.loadPage('cadastro_motorista')" style="cursor: pointer; display: none;" id="adminCard1">
                        <h3>👤 Cadastrar Motorista</h3>
                        <p>Gerenciar cadastro de motoristas</p>
                    </div>
                    <div class="card" onclick="frotaSystem.loadPage('cadastro_viatura')" style="cursor: pointer; display: none;" id="adminCard2">
                        <h3>🚗 Viatura</h3>
                        <p>Gerenciar cadastro de viaturas</p>
                    </div>
                    <div class="card" onclick="frotaSystem.loadPage('emprestimo_viatura')" style="cursor: pointer; display: none;" id="adminCard3">
                        <h3>📝 Empréstimo de Viatura</h3>
                        <p>Gerenciar empréstimos para outras unidades</p>
                    </div>
                    <div class="card" onclick="frotaSystem.loadPage('saldo_combustivel')" style="cursor: pointer; display: none;" id="adminCard4">
                        <h3>⛽ Saldo de Combustível</h3>
                        <p>Gerenciar saldos das viaturas</p>
                    </div>
                    <div class="card" onclick="frotaSystem.loadPage('viaturas_ativas')" style="cursor: pointer; display: none;" id="adminCard5">
                        <h3>📊 Viaturas Ativas</h3>
                        <p>Relatório de viaturas em uso</p>
                    </div>
                </div>
            </div>
        `;
        this.showAdminCards();
    }

    checkAdminAccess() {
        const user = auth.getCurrentUser();
        if (!user || !user.isAdmin) {
            alert('Acesso restrito para administradores.');
            return false;
        }
        return true;
    }

    // FUNÇÃO: Resetar saldos para R$ 3.000,00
    async resetarSaldosMensais() {
        try {
            // Atualizar saldo de todas as viaturas ativas
            for (const viatura of this.viaturas) {
                if (viatura.status === 'ATIVA') {
                    await DataService.updateViatura(viatura.id, {
                        ...viatura,
                        saldo: 3000.00
                    });
                }
            }
            
            // Recarregar dados atualizados
            await this.carregarDadosIniciais();
            console.log('Saldos mensais resetados para R$ 3.000,00');
        } catch (error) {
            console.error('Erro ao resetar saldos:', error);
        }
    }

    // FUNÇÃO: Limpar usuários excluídos (mantida para compatibilidade)
    limparUsuariosExcluidos() {
        // Esta função pode ser removida posteriormente se não for mais necessária
        console.log('Função limparUsuariosExcluidos chamada (SQLite não precisa)');
    }
    
    // NOVA FUNÇÃO: Carregar página de visualização de avarias para administradores
    async loadVisualizarAvariasPage(container) {
        // ADICIONAR: Recarregar dados mais recentes
        await this.carregarDadosIniciais();
        
        container.innerHTML = `
            <div class="page-content fade-in">
                <div class="form-section">
                    <h2>🔧 Visualização de Avarias Reportadas</h2>
                    
                    <div class="filtros-container">
                        <div class="form-row">
                            <div class="form-group">
                                <label for="filtroPeriodoAvarias">Período</label>
                                <select id="filtroPeriodoAvarias">
                                    <option value="todos">Todos os Registros</option>
                                    <option value="hoje">Hoje</option>
                                    <option value="ontem">Ontem</option>
                                    <option value="semana">Esta Semana</option>
                                    <option value="mes">Este Mês</option>
                                    <option value="especifico">Data Específica</option>
                                </select>
                            </div>
                            <div class="form-group" id="dataEspecificaAvariasContainer" style="display: none;">
                                <label for="filtroDataEspecificaAvarias">Data Específica</label>
                                <input type="date" id="filtroDataEspecificaAvarias">
                            </div>
                            <div class="form-group">
                                <label for="filtroStatusAvaria">Status</label>
                                <select id="filtroStatusAvaria">
                                    <option value="todos">Todos os Status</option>
                                    <option value="PENDENTE">Pendente</option>
                                    <option value="EM_ANALISE">Em Análise</option>
                                    <option value="EM_MANUTENCAO">Em Manutenção</option>
                                    <option value="RESOLVIDA">Resolvida</option>
                                </select>
                            </div>
                        </div>
                        
                        <div class="form-row">
                            <div class="form-group">
                                <input type="text" id="filtroBuscaAvarias" placeholder="Buscar por placa, patrimônio ou motorista..." class="search-input">
                            </div>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <button type="button" class="btn-primary" onclick="frotaSystem.filtrarAvarias()">
                                    <span class="btn-icon">🔍</span>
                                    Aplicar Filtros
                                </button>
                                <button type="button" class="btn-secondary" onclick="frotaSystem.exportarRelatorioAvarias('pdf')">
                                    <span class="btn-icon">📄</span>
                                    Exportar PDF
                                </button>
                                <button type="button" class="btn-secondary" onclick="frotaSystem.limparFiltrosAvarias()">
                                    <span class="btn-icon">🗑️</span>
                                    Limpar Filtros
                                </button>
                            </div>
                        </div>
                    </div>

                    <div class="resumo-cards">
                        <div class="cards-grid">
                            <div class="card">
                                <h3>Total de Avarias</h3>
                                <p class="total-avarias">${this.avarias.length}</p>
                            </div>
                            <div class="card">
                                <h3>Pendentes</h3>
                                <p class="avarias-pendentes">${this.avarias.filter(a => a.status === 'PENDENTE').length}</p>
                            </div>
                            <div class="card">
                                <h3>Em Manutenção</h3>
                                <p class="avarias-manutencao">${this.avarias.filter(a => a.status === 'EM_MANUTENCAO').length}</p>
                            </div>
                            <div class="card">
                                <h3>Resolvidas</h3>
                                <p class="avarias-resolvidas">${this.avarias.filter(a => a.status === 'RESOLVIDA').length}</p>
                            </div>
                        </div>
                    </div>

                    <!-- Tabela de Avarias -->
                    <div class="table-container-optimized">
                        <table class="data-table-optimized" id="tabelaAvarias">
                            <thead>
                                <tr>
                                    <th>Data</th>
                                    <th>Viatura</th>
                                    <th>Placa</th>
                                    <th>Patrimonio</th>
                                    <th>Problemas</th>
                                    <th>Motorista</th>
                                    <th>Status</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>
                            <tbody id="listaAvarias">
                                ${this.gerarListaAvarias()}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <!-- Modal para alterar status -->
            <div id="modalStatusAvaria" class="modal-overlay" style="display: none;">
                <div class="modal-content" style="max-width: 500px;">
                    <h2>Alterar Status da Avaria</h2>
                    <form id="formStatusAvaria">
                        <input type="hidden" id="avariaIdStatus">
                        <div class="form-grid">
                            <div class="form-row">
                                <div class="form-group full-width">
                                    <label for="novoStatusAvaria">Novo Status</label>
                                    <select id="novoStatusAvaria" required>
                                        <option value="PENDENTE">Pendente</option>
                                        <option value="EM_ANALISE">Em Análise</option>
                                        <option value="EM_MANUTENCAO">Em Manutenção</option>
                                        <option value="RESOLVIDA">Resolvida</option>
                                    </select>
                                </div>
                            </div>
                            <div class="form-row">
                                <div class="form-group full-width">
                                    <label for="observacaoStatus">Observação (opcional)</label>
                                    <textarea id="observacaoStatus" placeholder="Observação sobre a alteração de status..." rows="3"></textarea>
                                </div>
                            </div>
                        </div>
                        <div style="display: flex; gap: 1rem;">
                            <button type="submit" class="btn-primary">Salvar</button>
                            <button type="button" class="btn-secondary" onclick="frotaSystem.fecharModalStatus()">Cancelar</button>
                        </div>
                    </form>
                </div>
            </div>
        `;

        // Configurar eventos dos filtros
        document.getElementById('filtroPeriodoAvarias').addEventListener('change', (e) => {
            const dataEspecificaContainer = document.getElementById('dataEspecificaAvariasContainer');
            if (e.target.value === 'especifico') {
                dataEspecificaContainer.style.display = 'block';
            } else {
                dataEspecificaContainer.style.display = 'none';
            }
        });

        // Configurar busca em tempo real
        document.getElementById('filtroBuscaAvarias').addEventListener('input', (e) => {
            this.filtrarAvarias();
        });

        // Configurar formulário de status
        document.getElementById('formStatusAvaria').addEventListener('submit', (e) => {
            e.preventDefault();
            this.salvarStatusAvaria();
        });

        // Configurar tooltips
        setTimeout(() => {
            const cells = document.querySelectorAll('.data-table-optimized td');
            cells.forEach(cell => {
                if (cell.scrollWidth > cell.clientWidth) {
                    cell.setAttribute('title', cell.textContent);
                }
            });
        }, 100);
		this.aplicarTooltipsTabela(); // Garantir tooltips
    }
    
	// FUNÇÃO MELHORADA: Gerar lista de avarias
	// FUNÇÃO MELHORADA: Gerar lista de avarias (ORDENADA DO MAIS RECENTE PARA O MAIS ANTIGO)
	gerarListaAvarias(avariasFiltradas = null) {
		const avarias = avariasFiltradas || this.avarias;
		
		if (avarias.length === 0) {
			return `
				<tr>
					<td colspan="8" style="text-align: center; padding: 2rem; color: #666;">
						Nenhuma avaria encontrada para os filtros selecionados
					</td>
				</tr>
			`;
		}

		// ORDENAR por data mais recente primeiro (decrescente)
		const avariasOrdenadas = [...avarias].sort((a, b) => {
			// Criar objetos Date para comparação
			const dataA = new Date(a.data_verificacao);
			const dataB = new Date(b.data_verificacao);
			
			// Se as datas forem iguais, ordenar por hora ou timestamp
			if (dataA.getTime() === dataB.getTime() && a.created_at && b.created_at) {
				// Ordenar pelo timestamp de criação (mais recente primeiro)
				return new Date(b.created_at) - new Date(a.created_at);
			}
			
			// Ordenar por data (mais recente primeiro = dataB - dataA)
			return dataB - dataA;
		});

		return avariasOrdenadas.map(avaria => {
			// Converter problemas de JSON para array
			const problemasArray = typeof avaria.problemas === 'string' ? 
				JSON.parse(avaria.problemas) : avaria.problemas || [];
			
			const primeiroProblema = problemasArray.length > 0 ? problemasArray[0] : 'Nenhum problema informado';
			const problemasText = primeiroProblema.length > 50 ? 
				primeiroProblema.substring(0, 47) + '...' : primeiroProblema;
			
			const motoristaText = `${avaria.graduacao || ''} ${avaria.assinatura || ''}`;
			const motoristaDisplay = motoristaText.length > 20 ? 
				motoristaText.substring(0, 17) + '...' : motoristaText;

			return `
				<tr>
					<td title="${this.formatarDataSemFuso(avaria.data_verificacao)}">
						${this.formatarDataSemFuso(avaria.data_verificacao)}
					</td>
					<td title="${avaria.tipo_viatura}">${avaria.tipo_viatura}</td>
					<td>${avaria.placa}</td>
					<td>${avaria.patrimonio}</td>
					<td title="${primeiroProblema}">${problemasText}</td>
					<td title="${motoristaText}">${motoristaDisplay}</td>
					<td>
						<span class="status-badge-compact ${this.getStatusClassAvaria(avaria.status)}">
							${this.formatarStatusAvaria(avaria.status)}
						</span>
					</td>
					<td>
						<div style="display: flex; gap: 0.25rem; flex-wrap: nowrap;">
							<button class="btn-action btn-view" onclick="frotaSystem.verDetalhesAvaria('${avaria.id}')" title="Ver detalhes">
								👁️
							</button>
							<button class="btn-action btn-edit" onclick="frotaSystem.abrirModalStatus('${avaria.id}')" title="Alterar status">
								✏️
							</button>
						</div>
					</td>
				</tr>
			`;
		}).join('');
	}
	
	// NOVA FUNÇÃO: Recarregar tabela de avarias
	recarregarTabelaAvarias() {
		const tabela = document.getElementById('tabelaAvarias');
		if (tabela) {
			// Forçar redesenho da tabela
			tabela.style.display = 'none';
			setTimeout(() => {
				tabela.style.display = 'table';
				// Reaplicar tooltips
				this.aplicarTooltipsTabela();
			}, 50);
		}
	}

	// FUNÇÃO: Aplicar tooltips na tabela
	aplicarTooltipsTabela() {
		setTimeout(() => {
			const cells = document.querySelectorAll('.data-table-optimized td');
			cells.forEach(cell => {
				if (cell.scrollWidth > cell.clientWidth) {
					cell.setAttribute('title', cell.textContent);
				} else {
					cell.removeAttribute('title');
				}
			});
		}, 100);
	}

	// FUNÇÃO MELHORADA PARA EXCLUIR AVARIA COM FOTOS
	async excluirAvaria(avariaId) {
		console.log('🔍 [excluirAvaria] Iniciando exclusão:', avariaId);
		
		// Buscar a avaria para mostrar informações na confirmação
		const avaria = this.avarias.find(a => a.id === avariaId);
		if (!avaria) {
			alert('Avaria não encontrada!');
			return;
		}
		
		// Verificar se tem fotos
		let fotosInfo = '';
		try {
			const fotos = typeof avaria.fotos === 'string' ? JSON.parse(avaria.fotos) : avaria.fotos;
			if (fotos && Array.isArray(fotos) && fotos.length > 0) {
				fotosInfo = `\n📸 Esta avaria possui ${fotos.length} foto(s) que também serão excluídas.`;
			}
		} catch (e) {
			console.log('Erro ao verificar fotos:', e);
		}
		
		if (!confirm(`Tem certeza que deseja excluir esta comunicação de avaria?${fotosInfo}\n\n⚠️ Esta ação não pode ser desfeita.`)) {
			return;
		}

		try {
			// Excluir via API (que agora exclui avaria e fotos)
			console.log('🔍 [excluirAvaria] Chamando DataService.deleteAvaria...');
			const result = await DataService.deleteAvaria(avariaId);
			
			console.log('🔍 [excluirAvaria] Resultado da exclusão:', result);
			
			if (result.success) {
				// Remover do array local
				this.avarias = this.avarias.filter(a => a.id !== avariaId);
				console.log('✅ [excluirAvaria] Avaria removida do array local');
				
				// Mostrar mensagem detalhada
				let mensagemSucesso = '✅ Comunicação de avaria excluída com sucesso!';
				if (result.totalFotosExcluidas > 0) {
					mensagemSucesso += `\n📸 ${result.totalFotosExcluidas} foto(s) também foram excluída(s).`;
				}
				
				// Recarregar a página de visualização
				await this.loadVisualizarAvariasPage(document.getElementById('contentArea'));
				
				// Mostrar alerta de sucesso
				alert(mensagemSucesso);
				
				// Log adicional
				console.log('✅ [excluirAvaria] Exclusão concluída:', {
					avariaId: avariaId,
					fotosExcluidas: result.fotosExcluidas || [],
					totalFotosExcluidas: result.totalFotosExcluidas || 0
				});
			} else {
				console.error('❌ [excluirAvaria] API retornou erro:', result.message);
				alert('❌ Erro: ' + (result.message || 'Não foi possível excluir a avaria'));
			}
			
		} catch (error) {
			console.error('❌ [excluirAvaria] Erro na exclusão:', error);
			
			// Tentar fallback: excluir localmente se possível
			const confirmFallback = confirm('Erro ao excluir do servidor. Deseja remover apenas localmente?');
			
			if (confirmFallback) {
				this.avarias = this.avarias.filter(a => a.id !== avariaId);
				await this.loadVisualizarAvariasPage(document.getElementById('contentArea'));
				
				alert('⚠️ Avaria removida apenas localmente. Pode haver dados no servidor que precisam ser limpos manualmente.');
			}
		}
	}

    // NOVA FUNÇÃO: Formatar status para exibição
    formatarStatusAvaria(status) {
        const statusMap = {
            'PENDENTE': 'Pendente',
            'EM_ANALISE': 'Em Análise',
            'EM_MANUTENCAO': 'Em Manutenção',
            'RESOLVIDA': 'Resolvida'
        };
        return statusMap[status] || status;
    }

    // FUNÇÃO: Obter classe CSS para o status da avaria
    getStatusClassAvaria(status) {
        switch(status) {
            case 'PENDENTE':
                return 'status-pendente';
            case 'EM_ANALISE':
                return 'status-manutencao';
            case 'EM_MANUTENCAO':
                return 'status-manutencao';
            case 'RESOLVIDA':
                return 'status-ativo';
            default:
                return 'status-pendente';
        }
    }

	// FUNÇÃO: Filtrar avarias (CORRIGIDA)
	filtrarAvarias() {
		try {
			// Verificar se os elementos existem antes de acessá-los
			const periodoElement = document.getElementById('filtroPeriodoAvarias');
			const statusElement = document.getElementById('filtroStatusAvaria');
			const buscaElement = document.getElementById('filtroBuscaAvarias');
			
			if (!periodoElement || !statusElement || !buscaElement) {
				console.warn('Elementos de filtro não encontrados. A página pode ter sido recarregada.');
				return;
			}
			
			const periodo = periodoElement.value;
			const status = statusElement.value;
			const busca = buscaElement.value.toLowerCase();
			const hoje = new Date();
			
			let avariasFiltradas = this.avarias;

			// Filtrar por período
			if (periodo !== 'todos') {
				let dataFiltro;
				
				switch(periodo) {
					case 'hoje':
						const hojeStr = this.obterDataAtualFormatada();
						avariasFiltradas = avariasFiltradas.filter(avaria => avaria.data_verificacao === hojeStr);
						break;
					case 'ontem':
						const ontem = new Date(hoje);
						ontem.setDate(hoje.getDate() - 1);
						const ontemStr = this.formatarDataParaYYYYMMDD(ontem);
						avariasFiltradas = avariasFiltradas.filter(avaria => avaria.data_verificacao === ontemStr);
						break;
					case 'semana':
						const inicioSemana = new Date(hoje);
						inicioSemana.setDate(hoje.getDate() - hoje.getDay());
						avariasFiltradas = avariasFiltradas.filter(avaria => 
							new Date(avaria.data_verificacao) >= inicioSemana
						);
						break;
					case 'mes':
						const inicioMes = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
						avariasFiltradas = avariasFiltradas.filter(avaria => 
							new Date(avaria.data_verificacao) >= inicioMes
						);
						break;
					case 'especifico':
						const dataEspecificaElement = document.getElementById('filtroDataEspecificaAvarias');
						if (dataEspecificaElement && dataEspecificaElement.value) {
							avariasFiltradas = avariasFiltradas.filter(avaria => avaria.data_verificacao === dataEspecificaElement.value);
						}
						break;
				}
			}

			// Filtrar por status
			if (status !== 'todos') {
				avariasFiltradas = avariasFiltradas.filter(avaria => avaria.status === status);
			}

			// Filtrar por busca
			if (busca) {
				avariasFiltradas = avariasFiltradas.filter(avaria => 
					(avaria.placa && avaria.placa.toLowerCase().includes(busca)) ||
					(avaria.patrimonio && avaria.patrimonio.toLowerCase().includes(busca)) ||
					(avaria.assinatura && avaria.assinatura.toLowerCase().includes(busca)) ||
					(avaria.tipo_viatura && avaria.tipo_viatura.toLowerCase().includes(busca)) ||
					(avaria.problemas && avaria.problemas.toLowerCase().includes(busca))
				);
			}

			// Atualizar a tabela
			const listaElement = document.getElementById('listaAvarias');
			if (listaElement) {
				listaElement.innerHTML = this.gerarListaAvarias(avariasFiltradas);
			}

			// Atualizar contadores
			this.atualizarContadoresAvarias(avariasFiltradas);

			// Configurar tooltips novamente
			this.aplicarTooltipsTabela();
			
		} catch (error) {
			console.error('Erro em filtrarAvarias:', error);
		}
	}

    // FUNÇÃO: Atualizar contadores de avarias
    atualizarContadoresAvarias(avariasFiltradas = null) {
        const avarias = avariasFiltradas || this.avarias;
        
        document.querySelector('.total-avarias').textContent = avarias.length;
        document.querySelector('.avarias-pendentes').textContent = avarias.filter(a => a.status === 'PENDENTE').length;
        document.querySelector('.avarias-manutencao').textContent = avarias.filter(a => a.status === 'EM_MANUTENCAO').length;
        document.querySelector('.avarias-resolvidas').textContent = avarias.filter(a => a.status === 'RESOLVIDA').length;
    }

    // FUNÇÃO: Limpar filtros
    limparFiltrosAvarias() {
        document.getElementById('filtroPeriodoAvarias').value = 'todos';
        document.getElementById('filtroStatusAvaria').value = 'todos';
        document.getElementById('filtroBuscaAvarias').value = '';
        document.getElementById('dataEspecificaAvariasContainer').style.display = 'none';
        
        this.filtrarAvarias();
    }

    // FUNÇÃO: Abrir modal para alterar status
    abrirModalStatus(avariaId) {
        const avaria = this.avarias.find(a => a.id === avariaId);
        if (!avaria) {
            alert('Avaria não encontrada!');
            return;
        }

        document.getElementById('avariaIdStatus').value = avariaId;
        document.getElementById('novoStatusAvaria').value = avaria.status;
        document.getElementById('observacaoStatus').value = '';
        
        document.getElementById('modalStatusAvaria').style.display = 'flex';
    }

    // FUNÇÃO: Fechar modal de status
    fecharModalStatus() {
        document.getElementById('modalStatusAvaria').style.display = 'none';
    }

    // FUNÇÃO: Salvar alteração de status
    async salvarStatusAvaria() {
        const avariaId = document.getElementById('avariaIdStatus').value;
        const novoStatus = document.getElementById('novoStatusAvaria').value;
        const observacao = document.getElementById('observacaoStatus').value;

        const avariaIndex = this.avarias.findIndex(a => a.id === avariaId);
        if (avariaIndex === -1) {
            alert('Avaria não encontrada!');
            return;
        }

        try {
            // Atualizar no SQLite
            await DataService.updateAvaria(avariaId, {
                status: novoStatus
                // ADICIONAR: campo para observações se necessário
            });

            // Atualizar localmente
            this.avarias[avariaIndex].status = novoStatus;
            
            // Fechar modal e recarregar
            this.fecharModalStatus();
            this.filtrarAvarias();
            
            alert('Status atualizado com sucesso!');
        } catch (error) {
            console.error('Erro ao atualizar status:', error);
            alert('Erro ao atualizar status. Tente novamente.');
        }
    }
	
	// FUNÇÃO: Excluir comunicação de avaria
	// FUNÇÃO CORRIGIDA: Excluir avaria
	async excluirAvaria(avariaId) {
		console.log('🔍 [excluirAvaria] Iniciando exclusão:', avariaId);
		
		// Buscar a avaria para mostrar informações
		const avaria = this.avarias.find(a => a.id === avariaId);
		if (!avaria) {
			alert('Avaria não encontrada!');
			return;
		}
		
		// Verificar se tem fotos
		let fotosInfo = '';
		try {
			const fotos = typeof avaria.fotos === 'string' ? JSON.parse(avaria.fotos) : avaria.fotos;
			if (fotos && Array.isArray(fotos) && fotos.length > 0) {
				fotosInfo = `\n📸 Esta avaria possui ${fotos.length} foto(s) que também serão excluídas.`;
			}
		} catch (e) {
			console.log('Erro ao verificar fotos:', e);
		}
		
		if (!confirm(`Tem certeza que deseja excluir esta comunicação de avaria?${fotosInfo}\n\n⚠️ Esta ação não pode ser desfeita.`)) {
			return;
		}

		try {
			console.log('🔍 [excluirAvaria] Chamando DataService.deleteAvaria...');
			const result = await DataService.deleteAvaria(avariaId);
			
			console.log('🔍 [excluirAvaria] Resultado da exclusão:', result);
			
			if (result && result.success) {
				// Remover do array local
				this.avarias = this.avarias.filter(a => a.id !== avariaId);
				console.log('✅ [excluirAvaria] Avaria removida do array local');
				
				// Mostrar mensagem detalhada
				let mensagemSucesso = '✅ Comunicação de avaria excluída com sucesso!';
				if (result.totalFotosExcluidas > 0) {
					mensagemSucesso += `\n📸 ${result.totalFotosExcluidas} foto(s) também foram excluída(s).`;
				}
				
				// EM VEZ DE CHAMAR filtrarAvarias(), recarregar a página completa
				await this.loadVisualizarAvariasPage(document.getElementById('contentArea'));
				
				// Mostrar alerta de sucesso
				alert(mensagemSucesso);
				
			} else {
				const erroMsg = result ? result.message : 'Resposta inválida do servidor';
				console.error('❌ [excluirAvaria] API retornou erro:', erroMsg);
				alert('❌ Erro: ' + erroMsg);
			}
			
		} catch (error) {
			console.error('❌ [excluirAvaria] Erro na exclusão:', error);
			
			// Tentar excluir localmente
			const confirmFallback = confirm('Erro ao excluir do servidor: ' + error.message + '\n\nDeseja remover apenas localmente?');
			
			if (confirmFallback) {
				this.avarias = this.avarias.filter(a => a.id !== avariaId);
				await this.loadVisualizarAvariasPage(document.getElementById('contentArea'));
				
				alert('⚠️ Avaria removida apenas localmente. As fotos no servidor precisam ser limpas manualmente.');
			}
		}
	}

	// FUNÇÃO MODIFICADA: Carregar página de Saldo de Combustível (COM BOTÃO DE IMPORTAR)
	async loadSaldoCombustivelPage(container) {
		// ADICIONAR: Recarregar dados mais recentes
		await this.carregarDadosIniciais();
		
		container.innerHTML = `
			<div class="page-content fade-in">
				<div class="form-section">
					<h2>⛽ Saldo de Combustível das Viaturas</h2>
					
					<div class="table-actions" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
						<div style="display: flex; gap: 1rem;">
							<input type="text" id="filtroSaldoViaturas" placeholder="Filtrar viaturas..." class="search-input">
							<select id="filtroStatusSaldo" class="filter-select">
								<option value="">Todos os status</option>
								<option value="ATIVA">Ativas</option>
								<option value="INATIVA">Inativas</option>
								<option value="MANUTENCAO">Em Manutenção</option>
							</select>
						</div>
						
						<!-- NOVO: Botão para importar saldos -->
						<button class="btn-primary" onclick="frotaSystem.abrirModalImportacaoSaldos()">
							📁 Importar Saldos em Lote
						</button>
					</div>
					
					<div class="table-container">
						<table class="data-table">
							<thead>
								<tr>
									<th>Patrimônio</th>
									<th>Placa</th>
									<th>Modelo</th>
									<th>Saldo Atual (R$)</th>
									<th>Saldo Base (R$)</th>
									<th>Status</th>
									<th>Ações</th>
								</tr>
							</thead>
							<tbody id="listaSaldoViaturas">
								${this.viaturas.map(viatura => `
									<tr>
										<td>${viatura.patrimonio}</td>
										<td>${viatura.placa}</td>
										<td>${viatura.modelo}</td>
										<td>R$ ${viatura.saldo?.toFixed(2) || '0.00'}</td>
										<td>R$ ${(viatura.saldo_original || viatura.saldo || 3000.00).toFixed(2)}</td>
										<td><span class="status-badge ${viatura.status === 'ATIVA' ? 'status-ativo' : viatura.status === 'MANUTENCAO' ? 'status-manutencao' : 'status-inativo'}">${viatura.status}</span></td>
										<td>
											<button class="btn-action btn-edit" onclick="frotaSystem.editarSaldosViatura('${viatura.id}')">Saldo</button>
											<button class="btn-action btn-view" onclick="frotaSystem.verHistoricoAbastecimentos('${viatura.placa}')">Histórico</button>
										</td>
									</tr>
								`).join('')}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		`;

		// Configurar filtros
		document.getElementById('filtroSaldoViaturas').addEventListener('input', (e) => {
			this.filtrarSaldoViaturas(e.target.value);
		});

		document.getElementById('filtroStatusSaldo').addEventListener('change', (e) => {
			this.filtrarSaldoPorStatus(e.target.value);
		});
	}

	// NOVA FUNÇÃO: Abrir modal de importação de saldos
	abrirModalImportacaoSaldos() {
		const modalHTML = `
			<div id="importarSaldosModal" class="modal-overlay" style="display: flex;">
				<div class="modal-content" style="max-width: 800px;">
					<h2>📁 Importar Saldos em Lote</h2>
					<p style="margin-bottom: 1.5rem; color: #666;">
						Importe saldos de múltiplas viaturas de uma vez através de um arquivo de texto ou colando os dados diretamente.
						O sistema irá buscar as viaturas pela placa e atualizar os saldos correspondentes.
					</p>
					
					<div style="margin-bottom: 1.5rem;">
						<h4>📋 Formato Esperado:</h4>
						<div style="background: #f5f5f5; padding: 1rem; border-radius: 6px; font-family: monospace; font-size: 0.9rem; overflow-x: auto;">
							Placa &emsp; Cartão &emsp; Saldo Base &emsp; Saldo Atual<br>
							PCL-3766 &emsp; 63936206013696652 &emsp; 2000.00 &emsp; 2000.00<br>
							PCY-2415 &emsp; 63936206013174382 &emsp; 500.00 &emsp; 500.00<br>
							... (separado por tabulação ou espaços)
						</div>
					</div>
					
					<div style="display: flex; gap: 2rem; margin-bottom: 1.5rem;">
						<div style="flex: 1;">
							<h4>📄 Enviar Arquivo (.txt)</h4>
							<input type="file" id="arquivoSaldos" accept=".txt" class="file-input" style="width: 100%; margin-top: 0.5rem;">
							<small style="color: #666; display: block; margin-top: 0.5rem;">Arquivo de texto com os dados no formato acima</small>
						</div>
						
						<div style="flex: 1;">
							<h4>📋 Ou Cole os Dados</h4>
							<textarea id="dadosManuais" class="form-input" 
									  placeholder="Cole aqui os dados no formato: Placa [tab] Cartão [tab] Saldo Base [tab] Saldo Atual"
									  rows="6" style="width: 100%; margin-top: 0.5rem; font-family: monospace;"></textarea>
						</div>
					</div>
					
					<div id="previewImportacao" style="display: none; margin-bottom: 1.5rem;">
						<h4>🔍 Pré-visualização dos Dados</h4>
						<div class="table-container">
							<table class="data-table" id="tabelaPreview">
								<thead>
									<tr>
										<th>Placa</th>
										<th>Cartão</th>
										<th>Saldo Base</th>
										<th>Saldo Atual</th>
										<th>Status</th>
									</tr>
								</thead>
								<tbody id="listaPreview"></tbody>
							</table>
						</div>
					</div>
					
					<div style="display: flex; justify-content: space-between; align-items: center; margin-top: 2rem;">
						<div id="statusImportacao" style="display: none;">
							<span class="status-badge status-manutencao" id="contadorImportacao">0/0 viaturas processadas</span>
						</div>
						
						<div style="display: flex; gap: 1rem;">
							<button type="button" class="btn-secondary" onclick="frotaSystem.fecharModalImportacao()">Cancelar</button>
							<button type="button" class="btn-primary" onclick="frotaSystem.processarImportacaoSaldos()" id="btnProcessar">Processar Importação</button>
						</div>
					</div>
				</div>
			</div>
		`;

		// Adicionar modal ao DOM
		const modalContainer = document.createElement('div');
		modalContainer.innerHTML = modalHTML;
		document.body.appendChild(modalContainer);

		// Configurar eventos
		document.getElementById('arquivoSaldos').addEventListener('change', (e) => {
			this.carregarArquivoSaldos(e.target.files[0]);
		});

		document.getElementById('dadosManuais').addEventListener('input', (e) => {
			this.processarTextoManuais(e.target.value);
		});

		// Configurar para fechar modal ao clicar fora
		const modal = document.getElementById('importarSaldosModal');
		modal.addEventListener('click', (e) => {
			if (e.target === modal) {
				this.fecharModalImportacao();
			}
		});
	}

	// NOVA FUNÇÃO: Fechar modal de importação
	fecharModalImportacao() {
		const modal = document.getElementById('importarSaldosModal');
		if (modal) {
			modal.remove();
		}
	}

	// NOVA FUNÇÃO: Carregar arquivo de saldos
	async carregarArquivoSaldos(arquivo) {
		if (!arquivo || !arquivo.name.endsWith('.txt')) {
			alert('Por favor, selecione um arquivo .txt válido.');
			return;
		}

		try {
			const texto = await arquivo.text();
			this.processarTextoManuais(texto);
		} catch (error) {
			console.error('Erro ao ler arquivo:', error);
			alert('Erro ao ler o arquivo. Verifique se é um arquivo de texto válido.');
		}
	}

	// NOVA FUNÇÃO: Processar texto (de arquivo ou manual)
	processarTextoManuais(texto) {
		if (!texto.trim()) {
			document.getElementById('previewImportacao').style.display = 'none';
			return;
		}

		const linhas = texto.split('\n').filter(linha => linha.trim() !== '');
		const dadosProcessados = [];

		// Processar cada linha
		for (const linha of linhas) {
			// Ignorar cabeçalho se existir
			if (linha.toLowerCase().includes('placa') && linha.toLowerCase().includes('cartão')) {
				continue;
			}

			// Dividir por tabulação ou múltiplos espaços
			const partes = linha.split(/\t|\s{2,}/).filter(parte => parte.trim() !== '');
			
			if (partes.length >= 4) {
				const placa = partes[0].trim().toUpperCase();
				const cartao = partes[1].trim();
				const saldoBase = parseFloat(partes[2].replace(',', '.'));
				const saldoAtual = parseFloat(partes[3].replace(',', '.'));

				if (placa && !isNaN(saldoBase) && !isNaN(saldoAtual)) {
					// Verificar se a placa existe no sistema
					const viatura = this.viaturas.find(v => v.placa === placa);
					
					dadosProcessados.push({
						placa,
						cartao,
						saldoBase,
						saldoAtual,
						existe: !!viatura,
						patrimonio: viatura?.patrimonio || 'Não encontrada'
					});
				}
			}
		}

		// Armazenar dados para uso posterior
		this.dadosImportacao = dadosProcessados;

		// Mostrar preview
		this.mostrarPreviewImportacao(dadosProcessados);
	}

	// NOVA FUNÇÃO: Mostrar preview dos dados importados
	mostrarPreviewImportacao(dados) {
		const listaPreview = document.getElementById('listaPreview');
		const previewContainer = document.getElementById('previewImportacao');
		
		if (dados.length === 0) {
			previewContainer.style.display = 'none';
			return;
		}

		listaPreview.innerHTML = dados.map(item => `
			<tr class="${item.existe ? 'table-row-ok' : 'table-row-error'}">
				<td>${item.placa}</td>
				<td>${item.cartao}</td>
				<td>R$ ${item.saldoBase.toFixed(2)}</td>
				<td>R$ ${item.saldoAtual.toFixed(2)}</td>
				<td>
					${item.existe ? 
						'<span class="status-badge status-ativo">✓ Encontrada</span>' : 
						'<span class="status-badge status-inativo">✗ Não encontrada</span>'}
				</td>
			</tr>
		`).join('');

		// Atualizar contador
		const encontradas = dados.filter(d => d.existe).length;
		const total = dados.length;
		document.getElementById('contadorImportacao').textContent = 
			`${encontradas}/${total} viaturas encontradas`;

		previewContainer.style.display = 'block';
		
		// Habilitar/desabilitar botão de processar
		document.getElementById('btnProcessar').disabled = encontradas === 0;
	}

	// NOVA FUNÇÃO: Processar importação dos saldos
	async processarImportacaoSaldos() {
		if (!this.dadosImportacao || this.dadosImportacao.length === 0) {
			alert('Nenhum dado válido para importar.');
			return;
		}

		// Filtrar apenas viaturas existentes
		const dadosValidos = this.dadosImportacao.filter(d => d.existe);
		
		if (dadosValidos.length === 0) {
			alert('Nenhuma das placas encontradas corresponde a viaturas no sistema.');
			return;
		}

		// Confirmar importação
		if (!confirm(`Deseja atualizar os saldos de ${dadosValidos.length} viatura(s)?\n\nEsta ação não pode ser desfeita.`)) {
			return;
		}

		try {
			const btnProcessar = document.getElementById('btnProcessar');
			const statusImportacao = document.getElementById('statusImportacao');
			
			btnProcessar.disabled = true;
			btnProcessar.innerHTML = '🔄 Processando...';
			statusImportacao.style.display = 'block';

			let atualizadas = 0;
			let erros = 0;

			// Processar cada viatura
			for (let i = 0; i < dadosValidos.length; i++) {
				const item = dadosValidos[i];
				
				try {
					// Atualizar contador
					document.getElementById('contadorImportacao').textContent = 
						`Processando ${i + 1}/${dadosValidos.length}...`;

					// Encontrar viatura pelo ID (baseado na placa)
					const viatura = this.viaturas.find(v => v.placa === item.placa);
					
					if (viatura) {
						// Atualizar no banco de dados
						await DataService.updateViatura(viatura.id, {
							saldo: item.saldoAtual,
							saldo_original: item.saldoBase
						});

						// Atualizar localmente
						viatura.saldo = item.saldoAtual;
						viatura.saldo_original = item.saldoBase;
						
						atualizadas++;
					}
				} catch (error) {
					console.error(`Erro ao atualizar viatura ${item.placa}:`, error);
					erros++;
				}
			}

			// Fechar modal e mostrar resultado
			this.fecharModalImportacao();
			
			// Recarregar a página para mostrar dados atualizados
			this.loadSaldoCombustivelPage(document.getElementById('contentArea'));

			// Mostrar resumo
			alert(`✅ Importação concluída!\n\n` +
				  `Viaturas atualizadas: ${atualizadas}\n` +
				  `Erros: ${erros}\n\n` +
				  `Os saldos foram atualizados com sucesso.`);
				  
		} catch (error) {
			console.error('Erro na importação:', error);
			alert('Erro durante a importação. Verifique o console para detalhes.');
		}
	}

	// FUNÇÃO: Filtrar viaturas na página de saldo - MANTIDA
	filtrarSaldoViaturas(termo) {
		const linhas = document.querySelectorAll('#listaSaldoViaturas tr');
		linhas.forEach(linha => {
			const texto = linha.textContent.toLowerCase();
			linha.style.display = texto.includes(termo.toLowerCase()) ? '' : 'none';
		});
	}

	// FUNÇÃO: Filtrar saldo por status - MANTIDA
	filtrarSaldoPorStatus(status) {
		const linhas = document.querySelectorAll('#listaSaldoViaturas tr');
		linhas.forEach(linha => {
			if (!status) {
				linha.style.display = '';
				return;
			}
			const statusLinha = linha.querySelector('.status-badge').textContent;
			linha.style.display = statusLinha.includes(status) ? '' : 'none';
		});
	}
	//############################################
	//## Pagina de edição de saldo das viaturas ##
	//############################################
	
	// NOVA FUNÇÃO: Editar saldos da viatura (Saldo Atual e Saldo Base)
	async editarSaldosViatura(viaturaId) {
		const viatura = this.viaturas.find(v => v.id === viaturaId);
		if (!viatura) {
			alert('Viatura não encontrada!');
			return;
		}

		// Criar HTML para o prompt customizado
		const promptHTML = `
			<div id="editarSaldosModal" class="modal-overlay" style="display: flex;">
				<div class="modal-content" style="max-width: 500px;">
					<h2>💰 ${viatura.patrimonio} - ${viatura.placa}</h2>
					<form id="formEditarSaldos">
						<div class="form-grid">
							<div class="form-row">
								<div class="form-group">
									<label for="editarSaldoAtualPrompt">Saldo Atual (R$)</label>
									<input type="number" id="editarSaldoAtualPrompt" 
										   value="${viatura.saldo || 0}" 
										   step="0.01" required min="0" 
										   placeholder="0.00">
									<small style="color: #666; font-size: 0.8rem;">Saldo disponível para uso</small>
								</div>
							</div>
							
							<div class="form-row">
								<div class="form-group">
									<label for="editarSaldoBasePrompt">Saldo Base (R$)</label>
									<input type="number" id="editarSaldoBasePrompt" 
										   value="${viatura.saldo_original || viatura.saldo || 3000.00}" 
										   step="0.01" required min="0" 
										   placeholder="Valor para reset mensal">
									<small style="color: #666; font-size: 0.8rem;">Valor que será restaurado todo dia 1</small>
								</div>
							</div>
							
							<div class="info-card" style="background: #e8f4ff; padding: 0.75rem; border-radius: 6px; margin-top: 0.5rem;">
								<p style="margin: 0; font-size: 0.9rem; color: #1e3c72;">
									<strong>💡 Informação:</strong> O "Saldo Base" é o valor que será automaticamente restaurado todo dia 1° de cada mês. 
									O "Saldo Atual" é o valor disponível para uso no momento.
								</p>
							</div>
						</div>
						
						<div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
							<button type="submit" class="btn-primary">Salvar Alterações</button>
							<button type="button" class="btn-secondary" onclick="frotaSystem.fecharEditarSaldosModal()">Cancelar</button>
						</div>
					</form>
				</div>
			</div>
		`;

		// Adicionar o modal ao DOM
		const modalContainer = document.createElement('div');
		modalContainer.innerHTML = promptHTML;
		document.body.appendChild(modalContainer);

		// Configurar evento do formulário
		document.getElementById('formEditarSaldos').addEventListener('submit', (e) => {
			e.preventDefault();
			this.salvarEdicaoSaldos(viaturaId);
		});

		// Configurar eventos para fechar modal
		const modal = document.getElementById('editarSaldosModal');
		modal.addEventListener('click', (e) => {
			if (e.target === modal) {
				this.fecharEditarSaldosModal();
			}
		});
	}

	// FUNÇÃO: Fechar modal de edição de saldos
	fecharEditarSaldosModal() {
		const modal = document.getElementById('editarSaldosModal');
		if (modal) {
			modal.remove();
		}
	}

	// FUNÇÃO: Salvar edição dos saldos
	async salvarEdicaoSaldos(viaturaId) {
		const viaturaIndex = this.viaturas.findIndex(v => v.id === viaturaId);
		if (viaturaIndex === -1) {
			alert('Viatura não encontrada!');
			this.fecharEditarSaldosModal();
			return;
		}

		const saldoAtual = parseFloat(document.getElementById('editarSaldoAtualPrompt').value);
		const saldoBase = parseFloat(document.getElementById('editarSaldoBasePrompt').value);

		// Validações
		if (isNaN(saldoAtual) || saldoAtual < 0) {
			alert('Por favor, informe um saldo atual válido!');
			return;
		}

		if (isNaN(saldoBase) || saldoBase < 0) {
			alert('Por favor, informe um saldo base válido!');
			return;
		}

		try {
			// Atualizar no SQLite
			await DataService.updateViatura(viaturaId, {
				saldo: saldoAtual,
				saldo_original: saldoBase
			});

			// Atualizar localmente
			this.viaturas[viaturaIndex].saldo = saldoAtual;
			this.viaturas[viaturaIndex].saldo_original = saldoBase;

			// Fechar modal
			this.fecharEditarSaldosModal();

			// Recarregar a página
			this.loadSaldoCombustivelPage(document.getElementById('contentArea'));

			alert(`✅ Saldos atualizados com sucesso!\n\n` +
				  `Saldo Atual: R$ ${saldoAtual.toFixed(2)}\n` +
				  `Saldo Base: R$ ${saldoBase.toFixed(2)}`);
		} catch (error) {
			console.error('Erro ao atualizar saldos:', error);
			alert('Erro ao atualizar saldos. Tente novamente.');
		}
	}

    // FUNÇÃO: Ver histórico de abastecimentos
    async verHistoricoAbastecimentos(placa) {
        // ADAPTAÇÃO: Buscar abastecimentos específicos da viatura
        const viatura = this.viaturas.find(v => v.placa === placa);
        if (!viatura) return;

        let abastecimentosViatura = [];
        try {
            // Buscar todos os abastecimentos e filtrar pela viatura
            const todosAbastecimentos = await DataService.getAbastecimentos();
            abastecimentosViatura = todosAbastecimentos
                .filter(a => a.viatura_id === viatura.id)
                .slice(-10)
                .reverse();
        } catch (error) {
            console.error('Erro ao buscar histórico:', error);
            abastecimentosViatura = [];
        }
        
        let historicoHTML = `
            <div class="historico-abastecimentos">
                <h3>Histórico de Abastecimentos - ${placa}</h3>
                <div class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Data</th>
                                <th>Combustível</th>
                                <th>Litros</th>
                                <th>Valor (R$)</th>
                                <th>KM</th>
                                <th>Posto</th>
                            </tr>
                        </thead>
                        <tbody>
        `;
        
        if (abastecimentosViatura.length > 0) {
            abastecimentosViatura.forEach(abastecimento => {
                historicoHTML += `
                    <tr>
                        <td>${this.formatarDataDoBanco(abastecimento.data_abastecimento)}</td>
                        <td>${abastecimento.combustivel}</td>
                        <td>${abastecimento.litros}L</td>
                        <td>R$ ${abastecimento.valor_total}</td>
                        <td>${abastecimento.km_abastecimento}</td>
                        <td>${abastecimento.posto}</td>
                    </tr>
                `;
            });
        } else {
            historicoHTML += `
                <tr>
                    <td colspan="6" style="text-align: center;">Nenhum abastecimento registrado</td>
                </tr>
            `;
        }
        
        historicoHTML += `
                        </tbody>
                    </table>
                </div>
            </div>
        `;
        
        // Mostrar em modal ou nova página
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
        `;
        
        modal.innerHTML = `
            <div class="modal-content" style="background: white; padding: 2rem; border-radius: 12px; max-width: 800px; max-height: 80vh; overflow-y: auto;">
                ${historicoHTML}
                <div style="text-align: center; margin-top: 1rem;">
                    <button onclick="this.closest('.modal-overlay').remove()" class="btn-secondary">Fechar</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Fechar modal ao clicar fora
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

	//PAGINA DE CADASTRO DAS VIATURAS ATIVAS
	async loadUsoViaturaPage(container) {
		const user = auth.getCurrentUser();
		
		// OBTER DATA E HORA ATUAL DO SISTEMA LOCAL
		const agoraSistema = new Date();
		
		// Formatar data no formato YYYY-MM-DD
		const ano = agoraSistema.getFullYear();
		const mes = String(agoraSistema.getMonth() + 1).padStart(2, '0');
		const dia = String(agoraSistema.getDate()).padStart(2, '0');
		const dataFormatadaSistema = `${ano}-${mes}-${dia}`;
		
		// Obter hora atual do sistema no formato HH:MM
		const horaFormatada = String(agoraSistema.getHours()).padStart(2, '0');
		const minutosFormatados = String(agoraSistema.getMinutes()).padStart(2, '0');
		const horaAtualSistema = `${horaFormatada}:${minutosFormatados}`;
		
		console.log('📅 [loadUsoViaturaPage] Data/hora do sistema:', {
			dataFormatadaSistema,
			horaAtualSistema,
			dataLocal: agoraSistema.toLocaleDateString('pt-BR'),
			horaLocal: agoraSistema.toLocaleTimeString('pt-BR')
		});
		
		container.innerHTML = `
			<div class="page-content fade-in">
				<div class="form-section">
					<h2>🚗 Registro de Uso de Viatura</h2>
					<form id="usoViaturaForm">
						<div class="form-grid">
							<h3>👤 Dados do Motorista</h3>
							<div class="form-row">
								<div class="form-group">
									<label for="motoristaGrad">Graduação</label>
									<input type="text" id="motoristaGrad" value="${user?.graduacao || ''}" readonly>
								</div>
								<div class="form-group">
									<label for="motoristaMatricula">Matrícula</label>
									<input type="text" id="motoristaMatricula" value="${user?.matricula || ''}" readonly>
								</div>
							</div>
							
							<div class="form-row">
								<div class="form-group">
									<label for="motoristaCPF">CPF</label>
									<input type="text" id="motoristaCPF" value="${user?.cpf || ''}" readonly>
								</div>
								<div class="form-group">
									<label for="motoristaNome">Nome</label>
									<input type="text" id="motoristaNome" value="${user?.nome || ''}" readonly>
								</div>
							</div>
							
							<h3>🚗 Dados da Viatura</h3>
							<div class="form-row">
								<div class="form-group">
									<label for="viaturaPatrimonio">Viatura</label>
									<select id="viaturaPatrimonio" required>
										<option value="">Selecione a viatura...</option>
										${this.viaturas.filter(v => v.status === 'ATIVA').map(v => `<option value="${v.id}">${v.patrimonio} - ${v.placa}</option>`).join('')}
									</select> 
								</div>
								<div class="form-group">
									<label for="viaturaEmprego">Prefixo e Local</label>
									<input type="text" id="viaturaEmprego" required placeholder="Ex: GT-4110 Koban...">
									<label for="kmInicial">Informe o prefixo da viatura e a área de atuação.</label>
								</div>
							</div>
							
							<h3>📅 Dados Iniciais do Serviço</h3>
							<div class="form-row">
								<div class="form-group">
									<label for="dataInicial">Data</label>
									<input type="date" id="dataInicial" required value="${dataFormatadaSistema}">
								</div>
								<div class="form-group">
									<label for="horaInicial">Hora de Saída (HH:MM)</label>
									<input type="text" id="horaInicial" required 
										   pattern="[0-2][0-9]:[0-5][0-9]" 
										   placeholder="HH:MM" 
										   title="Formato: 00:00 a 23:59"
										   maxlength="5"
										   value="${horaAtualSistema}">
									<small class="hint-text">Formato: 00:00 a 23:59</small>
								</div>
								<div class="form-group">
									<label for="kmInicial">KM Inicial</label>
									<input type="number" id="kmInicial" required min="0" step="1" placeholder="Quilometragem no início">
									<label for="kmInicial">Km preenchido automático com base no último registro, verifique no Odômetro da viatura se está correto.</label>
								</div>
							</div>
							
							<div class="form-row">
								<div class="form-group full-width">
									<label for="observacoes">Observações</label>
									<textarea id="observacoes" placeholder="Observações adicionais sobre o uso da viatura..."></textarea>
								</div>
							</div>
						</div>
						
						<button type="submit" class="btn-primary">
							<span class="btn-icon">✅</span>
							Registra Uso da Viatura
						</button>
					</form>
				</div>

				<div class="form-section">
					<h2>📋 Registros Recentes de Uso</h2>
					<div class="table-container">
						<table class="data-table">
							<thead>
								<tr>
									<th>Status</th>
									<th>Ações</th>
									<th>Data</th>
									<th>Viatura</th>
									<th>Motorista</th>
									<th>KM Inicial</th>
									<th>KM Final</th>
								</tr>
							</thead>
							<tbody id="registrosUsoTable">
								<tr>
									<td colspan="7" style="text-align: center; padding: 2rem;">
										<div style="color: #6c757d;">
											<span style="font-size: 3rem;">📝</span>
											<p>Nenhum registro encontrado</p>
											<small>Os registros de uso aparecerão aqui</small>
										</div>
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</div>
			</div>

			<!-- Modal para Fechar/Editar Mapa -->
			<div id="modalFecharMapa" class="modal-overlay" style="display: none;">
				<div class="modal-content" style="max-width: 500px;">
					<h2 id="modalFecharMapaTitle">Fechar Mapa</h2>
					<form id="formFecharMapa">
						<input type="hidden" id="fecharMapaRegistroId">
						<div class="form-grid">
							<div class="form-row">
								<div class="form-group">
									<label for="fecharDataFinal">Data de Retorno</label>
									<input type="date" id="fecharDataFinal" required>
								</div>
								<div class="form-group">
									<label for="fecharHoraFinal">Hora de Retorno (HH:MM)</label>
									<input type="text" id="fecharHoraFinal" required 
										   pattern="[0-2][0-9]:[0-5][0-9]" 
										   placeholder="HH:MM" 
										   title="Formato: 00:00 a 23:59"
										   maxlength="5">
									<small class="hint-text">Formato: 00:00 a 23:59</small>
								</div>
							</div>
							<div class="form-row">
								<div class="form-group">
									<label for="fecharKmFinal">KM Final</label>
									<input type="number" id="fecharKmFinal" required min="0" step="1">
								</div>
							</div>
							<div class="form-row">
								<div class="form-group full-width">
									<label for="fecharObservacoes">Observações</label>
									<textarea id="fecharObservacoes" placeholder="Observações adicionais..."></textarea>
								</div>
							</div>
							<div id="tempoEdicaoInfo" class="info-card" style="display: none;">
								<p><strong>Atenção:</strong> Você pode editar os dados finais por até 20 minutos após o fechamento.</p>
								<p id="tempoRestante" style="font-weight: bold; color: var(--primary-color);"></p>
							</div>
						</div>
						<div style="display: flex; gap: 1rem;">
							<button type="submit" class="btn-primary" id="btnSalvarFecharMapa">Salvar</button>
							<button type="button" class="btn-secondary" onclick="frotaSystem.fecharModalFecharMapa()">Cancelar</button>
						</div>
					</form>
				</div>
			</div>
		`;

		// Configurar envio do formulário
		document.getElementById('usoViaturaForm').addEventListener('submit', (e) => {
			e.preventDefault();
			this.registrarUsoViatura();
		});

		// Configurar evento do modal
		const formFecharMapa = document.getElementById('formFecharMapa');
		if (formFecharMapa) {
			formFecharMapa.addEventListener('submit', (e) => {
				e.preventDefault();
				this.fecharMapa();
			});
		}

		// Configurar máscara para os campos de hora
		this.configurarMascaraHora('horaInicial');
		this.configurarMascaraHora('fecharHoraFinal');

		// Preencher data/hora atual no modal de fechar mapa
		const hojeSistema = new Date();
		const dataHoje = `${hojeSistema.getFullYear()}-${String(hojeSistema.getMonth() + 1).padStart(2, '0')}-${String(hojeSistema.getDate()).padStart(2, '0')}`;
		const horaAgora = `${String(hojeSistema.getHours()).padStart(2, '0')}:${String(hojeSistema.getMinutes()).padStart(2, '0')}`;
		
		// Configurar valores padrão para o modal (quando for aberto)
		document.getElementById('fecharDataFinal').value = dataHoje;
		document.getElementById('fecharHoraFinal').value = horaAgora;

		// NOVA FUNCIONALIDADE: Auto preencher KM ao selecionar viatura
		const viaturaSelect = document.getElementById('viaturaPatrimonio');
		const kmInicialInput = document.getElementById('kmInicial');
		
		viaturaSelect.addEventListener('change', (e) => {
			const viaturaId = e.target.value;
			this.autoPreencherKmInicial(viaturaId);
		});

		// Carregar registros do usuário logado
		await this.carregarRegistrosUsoUsuario();
		
		// CORREÇÃO: Ordenar os registros após carregar (mais recente primeiro)
		this.ordenarRegistrosPorData(); // ADICIONE ESTA LINHA
	}

	// ADICIONAR ESTE MÉTODO À CLASSE FrotaSystem
	/**
	 * Auto preencher KM Inicial ao selecionar uma viatura
	 * @param {string} viaturaId - ID da viatura selecionada
	 */
	autoPreencherKmInicial(viaturaId) {
		if (!viaturaId) {
			return;
		}
		
		const viatura = this.viaturas.find(v => v.id === viaturaId);
		const kmInicialInput = document.getElementById('kmInicial');
		
		if (viatura && kmInicialInput) {
			// Verificar se a viatura tem KM atual registrado
			const kmAtual = viatura.km_atual || viatura.kmAtual;
			
			if (kmAtual && kmAtual > 0) {
				// Preencher com o KM atual da viatura
				kmInicialInput.value = kmAtual;
				console.log(`✅ KM preenchido automaticamente: ${kmAtual} km para viatura ${viatura.patrimonio}`);
			} else {
				// Se não tiver KM registrado, deixar em branco
				kmInicialInput.value = '';
				kmInicialInput.placeholder = 'Informe o KM inicial';
				console.log(`⚠️ Viatura ${viatura.patrimonio} não tem KM registrado. Campo deixado em branco.`);
			}
		} else {
			// Se não encontrar a viatura, limpar o campo
			if (kmInicialInput) {
				kmInicialInput.value = '';
				kmInicialInput.placeholder = 'Selecione uma viatura válida';
			}
		}
	}	
	//#####################################################################################
	// FUNÇÃO: Gerar alerta de registro em aberto
	// FUNÇÃO: Gerar alerta de registro em aberto
	gerarAlertaRegistroAberto(registro) {
		const viatura = this.viaturas.find(v => v.id === registro.viatura_id);
		const patrimonio = viatura ? viatura.patrimonio : 'N/E';
		
		// Formatar data corretamente
		let dataFormatada;
		try {
			if (registro.data_inicial) {
				const [ano, mes, dia] = registro.data_inicial.split('-');
				dataFormatada = `${dia}/${mes}/${ano}`;
			} else {
				dataFormatada = 'N/E';
			}
		} catch (error) {
			console.error('Erro ao formatar data:', error);
			dataFormatada = 'N/E';
		}
		
		return `
			<div class="alerta-registro-aberto" style="
				background: linear-gradient(135deg, #fff3cd, #ffeaa7);
				border: 2px solid #ffc107;
				border-radius: 10px;
				padding: 1.5rem;
				margin-bottom: 1.5rem;
				box-shadow: 0 4px 6px rgba(0,0,0,0.07);
				position: relative;
				overflow: hidden;
			">
				<div style="position: absolute; top: 0; left: 0; right: 0; height: 4px; background: linear-gradient(90deg, #ffc107, #ff9800);"></div>
				
				<div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
					<div style="display: flex; align-items: center; gap: 15px;">
						<div style="
							background: #ff9800;
							color: white;
							width: 48px;
							height: 48px;
							border-radius: 50%;
							display: flex;
							align-items: center;
							justify-content: center;
							font-size: 24px;
							font-weight: bold;
						">
							⚠️
						</div>
						<div>
							<h3 style="margin: 0; color: #856404; font-size: 18px;">
								REGISTRO DE USO EM ABERTO
							</h3>
							<p style="margin: 5px 0 0 0; color: #856404; font-size: 14px;">
								Você precisa finalizar o registro atual antes de iniciar um novo
							</p>
						</div>
					</div>
					
					<button onclick="frotaSystem.abrirModalFecharMapa('${registro.id}')" 
							style="
								background: linear-gradient(135deg, #dc3545, #c82333);
								color: white;
								border: none;
								padding: 10px 20px;
								border-radius: 6px;
								font-weight: 600;
								cursor: pointer;
								display: flex;
								align-items: center;
								gap: 8px;
								font-size: 14px;
								transition: all 0.2s;
								white-space: nowrap;
							"
							onmouseover="this.style.background='linear-gradient(135deg, #c82333, #bd2130)'"
							onmouseout="this.style.background='linear-gradient(135deg, #dc3545, #c82333)'">
						<span style="font-size: 16px;">🔒</span>
						FECHAR MAPA
					</button>
				</div>
				
				<div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid rgba(255, 193, 7, 0.3);">
					<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
						<div class="info-item" style="background: rgba(255, 255, 255, 0.7); padding: 10px; border-radius: 6px;">
							<div style="font-size: 12px; color: #856404; font-weight: 600; margin-bottom: 4px;">
								🚗 VIATURA
							</div>
							<div style="font-size: 16px; color: #333; font-weight: bold;">
								${patrimonio} - ${viatura?.placa || 'N/E'}
							</div>
						</div>
						
						<div class="info-item" style="background: rgba(255, 255, 255, 0.7); padding: 10px; border-radius: 6px;">
							<div style="font-size: 12px; color: #856404; font-weight: 600; margin-bottom: 4px;">
								📅 DATA INÍCIO
							</div>
							<div style="font-size: 16px; color: #333; font-weight: bold;">
								${dataFormatada}
							</div>
						</div>
						
						<div class="info-item" style="background: rgba(255, 255, 255, 0.7); padding: 10px; border-radius: 6px;">
							<div style="font-size: 12px; color: #856404; font-weight: 600; margin-bottom: 4px;">
								⏰ HORA INÍCIO
							</div>
							<div style="font-size: 16px; color: #333; font-weight: bold;">
								${registro.hora_inicial || 'N/E'}
							</div>
						</div>
						
						<div class="info-item" style="background: rgba(255, 255, 255, 0.7); padding: 10px; border-radius: 6px;">
							<div style="font-size: 12px; color: #856404; font-weight: 600; margin-bottom: 4px;">
								🛣️ KM INICIAL
							</div>
							<div style="font-size: 16px; color: #333; font-weight: bold;">
								${registro.km_inicial || 'N/E'} km
							</div>
						</div>
					</div>
					
					${registro.emprego_missao ? `
						<div style="margin-top: 1rem;">
							<div style="font-size: 12px; color: #856404; font-weight: 600; margin-bottom: 4px;">
								🎯 EMPREGO/MISSÃO
							</div>
							<div style="
								background: rgba(255, 255, 255, 0.7);
								padding: 12px;
								border-radius: 6px;
								color: #333;
								font-size: 14px;
								border-left: 3px solid #ffc107;
							">
								${registro.emprego_missao}
							</div>
						</div>
					` : ''}
				</div>
				
				<div style="margin-top: 1rem; font-size: 12px; color: #856404; text-align: center; opacity: 0.8;">
					<span style="display: inline-flex; align-items: center; gap: 5px;">
						<span>ℹ️</span>
						Clique no botão "FECHAR MAPA" para finalizar este registro
					</span>
				</div>
			</div>
		`;
	}
	
		// FUNÇÃO CORRIGIDA: Carregar registros apenas do usuário logado com ordenação correta
	async carregarRegistrosUsoUsuario() {
		const user = auth.getCurrentUser();
		
		// Verificar se tem registro em aberto
		const registroAberto = user ? this.registrosUso.find(registro => 
			registro.motorista_id === user.id && 
			!registro.km_final && 
			registro.status !== 'FINALIZADO'
		) : null;
		
		// Buscar registros do usuário do SQLite
		let registrosUsuario = [];
		try {
			const todosRegistros = await DataService.getUsoViaturas();
			registrosUsuario = todosRegistros
				.filter(registro => registro.motorista_id === user.id)
				// CORREÇÃO: Ordenar por data mais recente (decrescente)
				.sort((a, b) => {
					// Combinar data e hora para comparação precisa
					const dataHoraA = new Date(a.data_inicial + 'T' + (a.hora_inicial || '00:00:00'));
					const dataHoraB = new Date(b.data_inicial + 'T' + (b.hora_inicial || '00:00:00'));
					return dataHoraB - dataHoraA; // Ordenação decrescente (mais recente primeiro)
				})
				.slice(0, 10); // Últimos 10 registros (já ordenados)
		} catch (error) {
			console.error('Erro ao carregar registros:', error);
			registrosUsuario = [];
		}

		const tbody = document.getElementById('registrosUsoTable');
		
		if (registrosUsuario.length === 0) {
			tbody.innerHTML = `
				<tr>
					<td colspan="8" style="text-align: center; padding: 2rem;">
						<div style="color: #6c757d;">
							<span style="font-size: 3rem;">📝</span>
							<p>Nenhum registro encontrado</p>
							<small>Os registros de uso aparecerão aqui</small>
						</div>
					</td>
				</tr>
			`;
			return;
		}

		tbody.innerHTML = registrosUsuario.map(registro => {
			// Buscar dados da viatura no array local
			const viatura = this.viaturas.find(v => v.id === registro.viatura_id);
			const patrimonio = viatura ? viatura.patrimonio : 'N/A';
			
			// Buscar dados do motorista no array local
			const motorista = this.motoristas.find(m => m.id === registro.motorista_id);
			const nomeGuerra = motorista ? motorista.nome_guerra : 'N/A';
			
			const status = registro.km_final ? 'FINALIZADO' : 'EM ANDAMENTO';
			const statusClass = registro.km_final ? 'status-finalizada' : 'status-pendente';
			
			// Destacar se for o registro em aberto
			const isRegistroAberto = registroAberto && registroAberto.id === registro.id;
			const rowStyle = isRegistroAberto ? 'background: linear-gradient(135deg, #fff3cd, #ffeaa7); border-left: 4px solid #ffc107;' : '';
			
			// FORMATAR DATA CORRETAMENTE para exibição
			let dataExibicao;
			try {
				// Tenta converter a data no formato YYYY-MM-DD para pt-BR
				if (registro.data_inicial) {
					const dataParts = registro.data_inicial.split('-');
					if (dataParts.length === 3) {
						dataExibicao = `${dataParts[2]}/${dataParts[1]}/${dataParts[0]}`;
					} else {
						dataExibicao = 'Data inválida';
					}
				} else {
					dataExibicao = 'N/E';
				}
			} catch (error) {
				console.error('Erro ao formatar data:', error);
				dataExibicao = 'Data inválida';
			}

			// Verificar se pode editar (dentro de 20 minutos)
			const podeEditar = this.podeEditarRegistro(registro);
			
			let botoes = '';
			if (!registro.km_final) {
				// Registro em andamento - botão Fechar Mapa
				botoes = `
					<button class="btn-action btn-edit" onclick="frotaSystem.abrirModalFecharMapa('${registro.id}')">
						${isRegistroAberto ? '🔒 Fechar Mapa' : 'Fechar Mapa'}
					</button>
				`;
			} else if (podeEditar) {
				// Registro finalizado há menos de 20 minutos - botão Editar
				botoes = `<button class="btn-action btn-edit" onclick="frotaSystem.abrirModalEditarMapa('${registro.id}')">Editar</button>`;
			} else {
				botoes = '-';
			}
			
			// BOTÃO EXCLUIR - Somente para registros que podem ser excluídos
			let botaoExcluir = '';
			// Condições para permitir exclusão: registro finalizado e em aberto por muito tempo
			// ou usuário admin pode excluir qualquer registro
			if (!registro.km_final || registro.status === 'ABERTO') {
				// Para registros em aberto ou finalizados mas com status aberto
				botaoExcluir = `
					<button class="btn-action btn-delete" 
							onclick="frotaSystem.confirmarExclusaoRegistro('${registro.id}')"
							title="Excluir registro">
						🗑️ Excluir
					</button>
				`;
			}

			return `
				<tr style="${rowStyle}">
					<td>
						${isRegistroAberto ? '<span style="color: #ff9800; font-weight: bold; margin-right: 5px;">⚠️</span> ' : ''}
						<span class="status-badge ${statusClass}">${status}</span>
					</td>
					<td>${botoes}</td>
					<td>${dataExibicao}</td>
					<td>${patrimonio}</td>
					<td>${nomeGuerra}</td>
					<td>${registro.km_inicial}</td>
					<td>${registro.km_final || '-'}</td>
					<td>${botaoExcluir}</td>
				</tr>
			`;
		}).join('');
	}
	
	
	async confirmarExclusaoRegistro(registroId) {
		if (!confirm('Tem certeza que deseja excluir este registro? Esta ação não pode ser desfeita.')) {
			return;
		}
		
		try {
			// Buscar o registro para verificar se pode ser excluído
			const registro = this.registrosUso.find(r => r.id === registroId);
			
			if (!registro) {
				alert('Registro não encontrado!');
				return;
			}
			
			// Verificar se o registro pode ser excluído
			// (registros em aberto ou finalizados recentemente podem ser excluídos)
			if (registro.km_final && registro.status === 'FINALIZADO') {
				// Verificar se o registro foi finalizado há mais de 24 horas
				const dataFinal = new Date(registro.data_final + 'T' + registro.hora_final);
				const agora = new Date();
				const diferencaHoras = (agora - dataFinal) / (1000 * 60 * 60);
				
				if (diferencaHoras > 24) {
					alert('Registros finalizados há mais de 24 horas não podem ser excluídos!');
					return;
				}
			}
			
			// Excluir do banco de dados VIA API
			console.log(`Tentando excluir registro ID: ${registroId}`);
			const resultado = await DataService.deleteUsoViatura(registroId);
			
			console.log('Resultado da exclusão:', resultado);
			
			if (resultado && resultado.success) {
				// Remover do array local
				this.registrosUso = this.registrosUso.filter(r => r.id !== registroId);
				
				// Atualizar a lista
				this.carregarRegistrosUsoUsuario();
				
				// Mostrar mensagem de sucesso
				if (typeof this.showNotification === 'function') {
					this.showNotification('Registro excluído com sucesso!', 'success');
				} else {
					alert('Registro excluído com sucesso!');
				}
			} else {
				const erroMsg = resultado ? resultado.message : 'Erro desconhecido';
				alert('Erro ao excluir registro: ' + erroMsg);
			}
			
		} catch (error) {
			console.error('Erro ao excluir registro:', error);
			
			// Mesmo com erro, tentar atualizar a lista (pode ter sido excluído mesmo com erro na resposta)
			// Remover do array local
			this.registrosUso = this.registrosUso.filter(r => r.id !== registroId);
			
			// Atualizar a lista
			this.carregarRegistrosUsoUsuario();
			
			alert('Registro excluído. Atualizando lista...');
		}
	}	
		
	// FUNÇÃO AUXILIAR: Ordenar registros por data (mais recente primeiro)
	ordenarRegistrosPorData() {
		// Ordenar o array local de registros de uso
		this.registrosUso.sort((a, b) => {
			// Criar datas completas para comparação
			const dataA = new Date(a.data_inicial + 'T' + (a.hora_inicial || '00:00:00'));
			const dataB = new Date(b.data_inicial + 'T' + (b.hora_inicial || '00:00:00'));
			
			// Para maior precisão, use timestamp se disponível
			if (a.created_at && b.created_at) {
				const timestampA = new Date(a.created_at);
				const timestampB = new Date(b.created_at);
				return timestampB - timestampA;
			}
			
			return dataB - dataA; // Ordenação decrescente (mais recente primeiro)
		});
		
		// Atualizar a exibição se a tabela estiver visível
		const tabela = document.getElementById('registrosUsoTable');
		if (tabela && tabela.children.length > 0) {
			this.carregarRegistrosUsoUsuario();
		}
	}

// FUNÇÃO: Verificar se motorista tem registro em aberto (para usar em outras páginas)
verificarRegistroAberto() {
    const user = auth.getCurrentUser();
    if (!user) return null;
    
    return this.registrosUso.find(registro => 
        registro.motorista_id === user.id && 
        !registro.km_final && 
        registro.status !== 'FINALIZADO'
    );
}

	// FUNÇÃO: Notificar registro em aberto (para mostrar notificação em outras páginas)
	notificarRegistroAberto() {
		const registroAberto = this.verificarRegistroAberto();
		if (!registroAberto) return;
		
		const viatura = this.viaturas.find(v => v.id === registroAberto.viatura_id);
		
		// Verificar se já existe uma notificação
		const notificacaoExistente = document.querySelector('.notificacao-registro-aberto');
		if (notificacaoExistente) return;
		
		// Formatar a data corretamente
		let dataFormatada;
		try {
			if (registroAberto.data_inicial) {
				const [ano, mes, dia] = registroAberto.data_inicial.split('-');
				dataFormatada = `${dia}/${mes}/${ano}`;
			} else {
				dataFormatada = 'N/E';
			}
		} catch (error) {
			console.error('Erro ao formatar data:', error);
			dataFormatada = 'N/E';
		}
		
		// Criar notificação flutuante
		const notificacao = document.createElement('div');
		notificacao.className = 'notificacao-registro-aberto';
		notificacao.style.cssText = `
			position: fixed;
			bottom: 20px;
			right: 20px;
			background: linear-gradient(135deg, #fff3cd, #ffeaa7);
			border: 2px solid #ffc107;
			border-radius: 10px;
			padding: 15px;
			z-index: 9999;
			max-width: 350px;
			box-shadow: 0 4px 12px rgba(0,0,0,0.15);
			animation: slideIn 0.3s ease-out;
		`;
		
		notificacao.innerHTML = `
			<div style="display: flex; align-items: flex-start; gap: 10px;">
				<div style="font-size: 24px; color: #ff9800;">⚠️</div>
				<div style="flex: 1;">
					<strong style="color: #856404; font-size: 14px;">REGISTRO DE USO EM ABERTO</strong>
					<p style="margin: 5px 0; color: #333; font-size: 13px;">
						Você tem um registro de viatura em aberto
					</p>
					<div style="font-size: 12px; color: #666; margin-bottom: 10px;">
						<div><strong>🚗 Viatura:</strong> ${viatura?.patrimonio || 'N/E'} - ${viatura?.placa || 'N/E'}</div>
						<div><strong>📅 Data:</strong> ${dataFormatada}</div>
						<div><strong>⏰ Hora:</strong> ${registroAberto.hora_inicial || 'N/E'}</div>
						<div><strong>🛣️ KM:</strong> ${registroAberto.km_inicial || 'N/E'} km</div>
					</div>
					<div style="display: flex; gap: 10px; flex-wrap: wrap;">
						<button onclick="frotaSystem.loadPage('uso_viatura')" 
								style="background: #ff9800; color: white; border: none; padding: 6px 12px; border-radius: 4px; font-size: 12px; cursor: pointer; font-weight: 600;">
							🔒 Ver e Fechar
						</button>
						<button onclick="this.parentElement.parentElement.parentElement.remove()" 
								style="background: transparent; color: #666; border: 1px solid #ddd; padding: 6px 12px; border-radius: 4px; font-size: 12px; cursor: pointer;">
							Ignorar
						</button>
					</div>
				</div>
			</div>
			<style>
				@keyframes slideIn {
					from { transform: translateX(100%); opacity: 0; }
					to { transform: translateX(0); opacity: 1; }
				}
				@keyframes slideOut {
					from { transform: translateX(0); opacity: 1; }
					to { transform: translateX(100%); opacity: 0; }
				}
			</style>
		`;
		
		document.body.appendChild(notificacao);
		
		// Adicionar evento para fechar ao clicar no botão Ignorar
		notificacao.querySelector('button:last-child').addEventListener('click', () => {
			notificacao.style.animation = 'slideOut 0.3s ease-out';
			setTimeout(() => {
				if (notificacao.parentNode) {
					notificacao.parentNode.removeChild(notificacao);
				}
			}, 300);
		});
		
		// Remover após 30 segundos
		setTimeout(() => {
			if (notificacao.parentNode) {
				notificacao.style.animation = 'slideOut 0.3s ease-out';
				setTimeout(() => {
					if (notificacao.parentNode) {
						notificacao.parentNode.removeChild(notificacao);
					}
				}, 300);
			}
		}, 30000);
	}

	// FUNÇÃO: Adicionar notificação em outras páginas (opcional)
	adicionarNotificacaoRegistroAberto() {
		const registroAberto = this.verificarRegistroAberto();
		if (!registroAberto) return;
		
		// Não mostrar notificação na página de uso de viatura
		if (window.location.href.includes('dashboard.html') && 
			document.getElementById('contentArea') && 
			document.getElementById('contentArea').innerHTML.includes('Registro de Uso de Viatura')) {
			return;
		}
		
		this.notificarRegistroAberto();
	}

    // NOVA FUNÇÃO: Verificar se registro pode ser editado (dentro de 20 minutos)
    podeEditarRegistro(registro) {
        if (!registro.km_final || !registro.updated_at) {
            return false;
        }
        
        const agora = new Date();
        const fechamento = new Date(registro.updated_at);
        const diferencaMinutos = (agora - fechamento) / (1000 * 60);
        
        return diferencaMinutos < 20; // 20 minutos
    }

	// FUNÇÃO: Abrir modal para fechar mapa
	abrirModalFecharMapa(registroId) {
		const modal = document.getElementById('modalFecharMapa');
		document.getElementById('fecharMapaRegistroId').value = registroId;
		document.getElementById('modalFecharMapaTitle').textContent = 'Fechar Mapa';
		document.getElementById('btnSalvarFecharMapa').textContent = 'Fechar Mapa';
		
		// USAR O MESMO MÉTODO DE loadUsoViaturaPage()
		const agoraSistema = new Date();
		const ano = agoraSistema.getFullYear();
		const mes = String(agoraSistema.getMonth() + 1).padStart(2, '0');
		const dia = String(agoraSistema.getDate()).padStart(2, '0');
		const dataAtualUTC3 = `${ano}-${mes}-${dia}`;
		
		const horaFormatada = String(agoraSistema.getHours()).padStart(2, '0');
		const minutosFormatados = String(agoraSistema.getMinutes()).padStart(2, '0');
		const horaAtualUTC3 = `${horaFormatada}:${minutosFormatados}`;
		
		// Preencher data e hora atuais UTC-3
		document.getElementById('fecharDataFinal').value = dataAtualUTC3;
		document.getElementById('fecharHoraFinal').value = horaAtualUTC3;
		
		// Limpar campos
		document.getElementById('fecharKmFinal').value = '';
		document.getElementById('fecharObservacoes').value = '';
		document.getElementById('tempoEdicaoInfo').style.display = 'none';
		
		modal.style.display = 'flex';
	}

    // NOVA FUNÇÃO: Abrir modal para editar mapa
    abrirModalEditarMapa(registroId) {
        const registro = this.registrosUso.find(r => r.id === registroId);
        if (!registro) {
            alert('Registro não encontrado!');
            return;
        }

        const modal = document.getElementById('modalFecharMapa');
        document.getElementById('fecharMapaRegistroId').value = registroId;
        document.getElementById('modalFecharMapaTitle').textContent = 'Editar Dados Finais';
        document.getElementById('btnSalvarFecharMapa').textContent = 'Salvar Edição';
        
        // Preencher com dados atuais
        document.getElementById('fecharDataFinal').value = registro.data_final;
        document.getElementById('fecharHoraFinal').value = registro.hora_final;
        document.getElementById('fecharKmFinal').value = registro.km_final;
        document.getElementById('fecharObservacoes').value = registro.observacoes || '';
        
        // Mostrar informações de tempo de edição
        document.getElementById('tempoEdicaoInfo').style.display = 'block';
        this.atualizarTempoRestante(registro);
        
        modal.style.display = 'flex';
    }

    // NOVA FUNÇÃO: Atualizar tempo restante para edição
    atualizarTempoRestante(registro) {
        if (!registro.updated_at) return;
        
        const agora = new Date();
        const fechamento = new Date(registro.updated_at);
        const diferencaMinutos = (agora - fechamento) / (1000 * 60);
        const minutosRestantes = Math.max(0, 20 - Math.floor(diferencaMinutos));
        
        document.getElementById('tempoRestante').textContent = 
            `Tempo restante para edição: ${minutosRestantes} minutos`;
        
        if (minutosRestantes > 0) {
            setTimeout(() => this.atualizarTempoRestante(registro), 60000); // Atualizar a cada minuto
        }
    }

    // NOVA FUNÇÃO: Fechar modal
    fecharModalFecharMapa() {
        document.getElementById('modalFecharMapa').style.display = 'none';
    }

	// FUNÇÃO CORRIGIDA: Processar fechamento/edição do mapa
	async fecharMapa() {
		const registroId = document.getElementById('fecharMapaRegistroId').value;
		const registroIndex = this.registrosUso.findIndex(r => r.id === registroId);
		
		if (registroIndex === -1) {
			alert('Registro não encontrado!');
			return;
		}

		// USAR O MESMO MÉTODO DE loadUsoViaturaPage() - UTC-3
		const agoraSistema = new Date();
		
		// Formatar data no formato YYYY-MM-DD (UTC-3) - MESMO MÉTODO
		const ano = agoraSistema.getFullYear();
		const mes = String(agoraSistema.getMonth() + 1).padStart(2, '0');
		const dia = String(agoraSistema.getDate()).padStart(2, '0');
		const dataAtualUTC3 = `${ano}-${mes}-${dia}`;
		
		// Obter hora atual no formato HH:MM (UTC-3) - MESMO MÉTODO
		const horaFormatada = String(agoraSistema.getHours()).padStart(2, '0');
		const minutosFormatados = String(agoraSistema.getMinutes()).padStart(2, '0');
		const horaAtualUTC3 = `${horaFormatada}:${minutosFormatados}`;

		// Obter valores do formulário
		const dataFinalInput = document.getElementById('fecharDataFinal').value;
		const horaFinalInput = document.getElementById('fecharHoraFinal').value;
		
		const dadosFinais = {
			// Se o usuário não informou data, usar a data atual UTC-3
			data_final: dataFinalInput || dataAtualUTC3,
			// Se o usuário não informou hora, usar a hora atual UTC-3
			hora_final: horaFinalInput || horaAtualUTC3,
			km_final: parseInt(document.getElementById('fecharKmFinal').value)
		};

		const observacoes = document.getElementById('fecharObservacoes').value;

		// VALIDAR HORA - usar a mesma validação
		const validacaoHora = this.validarHora(dadosFinais.hora_final);
		if (!validacaoHora.valido) {
			alert(validacaoHora.mensagem);
			return;
		}

		// Validar dados
		if (!dadosFinais.data_final || !dadosFinais.hora_final || !dadosFinais.km_final) {
			alert('Por favor, preencha todos os campos obrigatórios!');
			return;
		}

		// Validar KM final
		const kmInicial = this.registrosUso[registroIndex].km_inicial;
		if (dadosFinais.km_final < kmInicial) {
			alert('KM final não pode ser menor que KM inicial!');
			return;
		}

		try {
			// Atualizar no SQLite
			await DataService.updateUsoViatura(registroId, {
				...dadosFinais,
				observacoes: observacoes,
				status: 'FINALIZADO',
				updated_at: new Date().toISOString()
			});

			// Atualizar localmente
			this.registrosUso[registroIndex] = {
				...this.registrosUso[registroIndex],
				...dadosFinais,
				observacoes: observacoes,
				status: 'FINALIZADO',
				updated_at: new Date().toISOString()
			};

			// 🔄 Atualizar o KM da viatura no cadastro
			const viaturaId = this.registrosUso[registroIndex].viatura_id;
			const viatura = this.viaturas.find(v => v.id === viaturaId);
			
			if (viatura) {
				// Atualizar o KM atual da viatura com o KM final
				viatura.km_atual = dadosFinais.km_final;
				
				// Atualizar no banco de dados
				await DataService.updateViatura(viaturaId, {
					...viatura,
					km_atual: dadosFinais.km_final
				});
				
				console.log(`✅ KM da viatura ${viatura.patrimonio} atualizado para: ${dadosFinais.km_final}`);
			}

			// Fechar o modal
			this.fecharModalFecharMapa();

			// Recarregar a lista de registros
			await this.carregarRegistrosUsoUsuario();

			alert('Mapa fechado com sucesso! O registro foi finalizado e o KM da viatura atualizado.');
		} catch (error) {
			console.error('Erro ao fechar mapa:', error);
			alert('Erro ao fechar mapa. Tente novamente.');
		}
	}
    // =============================================
    // FUNÇÃO RESPONSÁVEL POR INSERIR O REGISTRO DE USO DAS VIATURAS
    // =============================================
	async registrarUsoViatura() {
		const user = auth.getCurrentUser();
		const viaturaId = document.getElementById('viaturaPatrimonio').value;
		const viatura = this.viaturas.find(v => v.id === viaturaId);
		
		if (!viatura) {
			alert('Viatura não encontrada!');
			return;
		}

		// =============================================
		// NOVA VERIFICAÇÃO: VERIFICAR SE EXISTE REGISTRO EM ABERTO PARA A VIATURA
		// =============================================
		const registrosEmAberto = this.registrosUso.filter(registro => 
			registro.viatura_id === viaturaId && 
			!registro.km_final && 
			registro.status !== 'FINALIZADO'
		);
		
		if (registrosEmAberto.length > 0) {
			// Encontrar o último registro em aberto
			const ultimoRegistroEmAberto = registrosEmAberto.sort((a, b) => 
				new Date(b.data_inicial + ' ' + b.hora_inicial) - new Date(a.data_inicial + ' ' + a.hora_inicial)
			)[0];
			
			// Buscar dados do motorista que está com o registro em aberto
			const motoristaRegistro = this.motoristas.find(m => m.id === ultimoRegistroEmAberto.motorista_id);
			const nomeMotorista = motoristaRegistro ? 
				`${motoristaRegistro.graduacao} ${motoristaRegistro.nome_guerra || motoristaRegistro.nomeGuerra}` : 
				'Motorista desconhecido';
			
			// Formatar data para exibição
			let dataFormatada;
			try {
				if (ultimoRegistroEmAberto.data_inicial) {
					const [ano, mes, dia] = ultimoRegistroEmAberto.data_inicial.split('-');
					dataFormatada = `${dia}/${mes}/${ano}`;
				} else {
					dataFormatada = 'Data não informada';
				}
			} catch (error) {
				dataFormatada = 'Data inválida';
			}
			
			// Criar mensagem detalhada
			const mensagem = `🚨 ATENÇÃO: Esta viatura possui um registro em aberto!\n\n` +
							`🚗 Viatura: ${viatura.patrimonio} - ${viatura.placa}\n` +
							`👤 Motorista: ${nomeMotorista}\n` +
							`📅 Data início: ${dataFormatada}\n` +
							`⏰ Hora início: ${ultimoRegistroEmAberto.hora_inicial || 'Não informada'}\n` +
							`🛣️ KM inicial: ${ultimoRegistroEmAberto.km_inicial || 'Não informado'} km\n\n` +
							`ℹ️ É necessário fechar o registro anterior antes de abrir um novo para esta viatura.`;
			
			alert(mensagem);
			return; // Impede o registro de novo uso
		}
		// =============================================
		// FIM DA NOVA VERIFICAÇÃO
		// =============================================

		// VALIDAR HORA
		const horaInicialInput = document.getElementById('horaInicial').value;
		const validacaoHora = this.validarHora(horaInicialInput);
		if (!validacaoHora.valido) {
			alert(validacaoHora.mensagem);
			return;
		}
		
		// USAR DATA ATUAL UTC-3 SE NÃO INFORMADA
		let dataInicialInput = document.getElementById('dataInicial').value;
		if (!dataInicialInput) {
			dataInicialInput = getCurrentDateBR(); // Usar data atual UTC-3
		}
		
		// VALIDAÇÃO: Verificar se a data é válida
		if (!dataInicialInput) {
			alert('Por favor, informe uma data válida!');
			return;
		}
		
		// Verificar se a data não é no futuro (ajustado para UTC-3)
		const hojeBR = getCurrentDateBR();
		const dataSelecionada = dataInicialInput;
		
		if (dataSelecionada > hojeBR) {
			if (!confirm('A data selecionada é no futuro. Deseja continuar?')) {
				return;
			}
		}

		const registro = {
			motorista_id: user.id,
			viatura_id: viaturaId,
			emprego_missao: document.getElementById('viaturaEmprego').value,
			data_inicial: dataInicialInput, // Formato YYYY-MM-DD (UTC-3)
			hora_inicial: horaInicialInput, // Usar hora validada
			km_inicial: parseInt(document.getElementById('kmInicial').value),
			observacoes: document.getElementById('observacoes').value,
			status: 'ABERTO',
			timestamp: new Date().toISOString()
		};

		console.log('🔍 [registrarUsoViatura] Dados a serem enviados (UTC-3):', registro);

		try {
			// Salvar no SQLite
			const result = await DataService.createUsoViatura(registro);
			
			if (result.success) {
				// Atualizar localmente
				registro.id = result.id;
				this.registrosUso.push(registro);
				
				alert('✅ Uso de viatura registrado com sucesso!\n' +
					  `Data (UTC-3): ${formatDateForDisplay(dataInicialInput)}\n` +
					  `Hora (UTC-3): ${horaInicialInput}`);
				
				// Resetar apenas alguns campos, mantendo data/hora atuais UTC-3
				document.getElementById('viaturaEmprego').value = '';
				document.getElementById('kmInicial').value = '';
				document.getElementById('observacoes').value = '';
				document.getElementById('viaturaPatrimonio').selectedIndex = 0;
				
				// Manter data e hora atuais UTC-3
				document.getElementById('dataInicial').value = getCurrentDateBR();
				document.getElementById('horaInicial').value = getCurrentTimeBR();
				
				// Recarregar a página para atualizar o histórico
				await this.carregarRegistrosUsoUsuario();
			} else {
				alert('Erro ao registrar uso: ' + (result.message || 'Tente novamente.'));
			}
		} catch (error) {
			console.error('Erro ao registrar uso:', error);
			alert('Erro ao registrar uso de viatura. Tente novamente.');
		}
	}

	// FUNÇÃO MODIFICADA: Carregar página de abastecimento com botão de edição
	async loadAbastecimentoPage(container) {
		const user = auth.getCurrentUser();
		
		// CARREGAR DADOS COMPLETOS DOS ABASTECIMENTOS
		await this.carregarDadosIniciais();
		
		// Obter abastecimentos filtrados por usuário (mesmo para admin)
		let abastecimentosDoUsuario;
		if (user && user.isAdmin) {
			// Administrador: ver apenas seus próprios abastecimentos
			abastecimentosDoUsuario = this.abastecimentos.filter(
				abastecimento => abastecimento.motorista_id === user.id
			);
		} else if (user) {
			// Motorista: ver apenas seus próprios abastecimentos
			abastecimentosDoUsuario = this.abastecimentos.filter(
				abastecimento => abastecimento.motorista_id === user.id
			);
		} else {
			abastecimentosDoUsuario = [];
		}
		
		const ultimoAbastecimento = abastecimentosDoUsuario.length > 0 ? 
			abastecimentosDoUsuario.sort((a, b) => new Date(b.data_abastecimento + ' ' + b.hora_abastecimento) - 
												 new Date(a.data_abastecimento + ' ' + a.hora_abastecimento))[0] : null;
		
		// Verificar se o último abastecimento pode ser editado (dentro de 12 horas)
		const podeEditarAbastecimento = ultimoAbastecimento && 
			this.verificarPodeEditarAbastecimento(ultimoAbastecimento);
		
		// CORREÇÃO: Usar função local para obter data/hora no fuso horário correto
		const horaAtualLocal = this.getCurrentLocalTime();
		const dataAtualLocal = this.getCurrentLocalDate();
		
		container.innerHTML = `
			<div class="page-content fade-in">
				<!-- BOTÃO DE EDITAR ÚLTIMO ABASTECIMENTO (SE APLICÁVEL) -->
				${podeEditarAbastecimento ? `
					<div class="alerta-edicao-abastecimento" style="
						background: linear-gradient(135deg, #e0f7fa, #b2ebf2);
						border: 2px solid #00bcd4;
						border-radius: 10px;
						padding: 1.5rem;
						margin-bottom: 1.5rem;
						box-shadow: 0 4px 6px rgba(0,0,0,0.07);
						position: relative;
						overflow: hidden;
					">
						<div style="position: absolute; top: 0; left: 0; right: 0; height: 4px; background: linear-gradient(90deg, #00bcd4, #0097a7);"></div>
						
						<div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
							<div style="display: flex; align-items: center; gap: 15px;">
								<div style="
									background: #00bcd4;
									color: white;
									width: 48px;
									height: 48px;
									border-radius: 50%;
									display: flex;
									align-items: center;
									justify-content: center;
									font-size: 24px;
									font-weight: bold;
								">
									✏️
								</div>
								<div>
									<h3 style="margin: 0; color: #006064; font-size: 18px;">
										EDITAR ÚLTIMO ABASTECIMENTO
									</h3>
									<p style="margin: 5px 0 0 0; color: #006064; font-size: 14px;">
										Você pode editar seu último abastecimento nas primeiras 12 horas
									</p>
								</div>
							</div>
							
							<button onclick="frotaSystem.abrirModalEditarAbastecimento('${ultimoAbastecimento.id}')" 
									style="
										background: linear-gradient(135deg, #00bcd4, #0097a7);
										color: white;
										border: none;
										padding: 10px 20px;
										border-radius: 6px;
										font-weight: 600;
										cursor: pointer;
										display: flex;
										align-items: center;
										gap: 8px;
										font-size: 14px;
										transition: all 0.2s;
										white-space: nowrap;
									"
									onmouseover="this.style.background='linear-gradient(135deg, #0097a7, #00838f)'"
									onmouseout="this.style.background='linear-gradient(135deg, #00bcd4, #0097a7)'">
								<span style="font-size: 16px;">✏️</span>
								EDITAR ÚLTIMO ABASTECIMENTO
							</button>
						</div>
						
						<div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid rgba(0, 188, 212, 0.3);">
							<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
								<div class="info-item" style="background: rgba(255, 255, 255, 0.7); padding: 10px; border-radius: 6px;">
									<div style="font-size: 12px; color: #006064; font-weight: 600; margin-bottom: 4px;">
										⛽ VIATURA
									</div>
									<div style="font-size: 16px; color: #333; font-weight: bold;">
										${this.obterInfoViaturaParaAbastecimento(ultimoAbastecimento)}
									</div>
								</div>
								
								<div class="info-item" style="background: rgba(255, 255, 255, 0.7); padding: 10px; border-radius: 6px;">
									<div style="font-size: 12px; color: #006064; font-weight: 600; margin-bottom: 4px;">
										📅 DATA/HORA
									</div>
									<div style="font-size: 16px; color: #333; font-weight: bold;">
										${this.formatarDataDoBanco(ultimoAbastecimento.data_abastecimento)} às ${ultimoAbastecimento.hora_abastecimento}
									</div>
								</div>
								
								<div class="info-item" style="background: rgba(255, 255, 255, 0.7); padding: 10px; border-radius: 6px;">
									<div style="font-size: 12px; color: #006064; font-weight: 600; margin-bottom: 4px;">
										🛣️ KM
									</div>
									<div style="font-size: 16px; color: #333; font-weight: bold;">
										${ultimoAbastecimento.km_abastecimento || 'N/E'} km
									</div>
								</div>
								
								<div class="info-item" style="background: rgba(255, 255, 255, 0.7); padding: 10px; border-radius: 6px;">
									<div style="font-size: 12px; color: #006064; font-weight: 600; margin-bottom: 4px;">
										⏳ TEMPO RESTANTE
									</div>
									<div style="font-size: 16px; color: #333; font-weight: bold;" id="tempoRestanteEdicao">
										${this.calcularTempoRestanteEdicao(ultimoAbastecimento)}
									</div>
								</div>
							</div>
							
							${ultimoAbastecimento.posto ? `
								<div style="margin-top: 1rem;">
									<div style="font-size: 12px; color: #006064; font-weight: 600; margin-bottom: 4px;">
										🏪 POSTO
									</div>
									<div style="
										background: rgba(255, 255, 255, 0.7);
										padding: 12px;
										border-radius: 6px;
										color: #333;
										font-size: 14px;
										border-left: 3px solid #00bcd4;
									">
										${ultimoAbastecimento.posto}
									</div>
								</div>
							` : ''}
						</div>
						
						<div style="margin-top: 1rem; font-size: 12px; color: #006064; text-align: center; opacity: 0.8;">
							<span style="display: inline-flex; align-items: center; gap: 5px;">
								<span>ℹ️</span>
								Você tem 12 horas para editar o KM e Valor do abastecimento após o registro
							</span>
						</div>
					</div>
				` : ''}
				
				<div class="form-section">
					<h2>⛽ Registro de Abastecimento</h2>
					
					<form id="abastecimentoForm">
						<div class="form-grid">
							<!-- Dados do Motorista -->
							<h3>👤 Dados do Motorista</h3>
							<div class="form-row">
								<div class="form-group">
									<label for="abastecimentoMotorista">Motorista</label>
									<input type="text" id="abastecimentoMotorista" value="${user?.nome_guerra || user?.nomeGuerra || user?.nome || ''}" readonly class="readonly-field">
								</div>
								<div class="form-group">
									<label for="abastecimentoMatricula">Matrícula</label>
									<input type="text" id="abastecimentoMatricula" value="${user?.matricula || ''}" readonly class="readonly-field">
								</div>
							</div>

							<h3>🚙 Dados da Viatura</h3>
							<div class="form-row">
								<div class="form-group">
									<label for="abastecimentoPlaca">Viatura</label>
									<select id="abastecimentoPlaca" required>
										<option value="">Selecione a viatura...</option>
										${this.viaturas.map(v => `<option value="${v.id}">${v.placa} - ${v.modelo}</option>`).join('')}
									</select>
								</div>
								<div class="form-group">
									<label for="abastecimentoSaldo">Saldo Disponível</label>
									<input type="text" id="abastecimentoSaldo" readonly class="saldo-disponivel" value="R$ 0,00">
								</div>
								<div class="form-group">
									<label for="ultimoKmAbastecimento">KM último abastecimento</label>
									<input type="text" id="ultimoKmAbastecimento" readonly class="readonly-field" value="" placeholder="Nenhum registro">
								</div>
							</div>
							
							<h3>📅 Dados do Abastecimento</h3>
							<div class="form-row">
								<div class="form-group">
									<label for="abastecimentoData">Data do Abastecimento</label>
									<input type="date" id="abastecimentoData" required value="${dataAtualLocal}">
									<small class="hint-text">Fuso horário: Brasília (UTC-3)</small>
								</div>
								<div class="form-group">
									<label for="abastecimentoHora">Hora (HH:MM)</label>
									<input type="text" id="abastecimentoHora" required 
										   pattern="[0-2][0-9]:[0-5][0-9]" 
										   placeholder="HH:MM" 
										   title="Formato: 00:00 a 23:59"
										   maxlength="5"
										   value="${horaAtualLocal}">
									<small class="hint-text">Formato: 00:00 a 23:59 (Fuso: Brasília)</small>
								</div>
								<div class="form-group">
									<label for="abastecimentoKm">KM Atual da Viatura</label>
									<input type="number" id="abastecimentoKm" required min="0" step="1" placeholder="Quilometragem atual">
								</div>
							</div>
							
							<div class="form-row">
								<div class="form-group">
									<label for="abastecimentoLitros">Quantidade de Litros</label>
									<input type="number" id="abastecimentoLitros" step="0.01" required min="0.1" placeholder="Ex: 45.50">
								</div>
								<div class="form-group">
									<label for="abastecimentoValor">Valor Total (R$)</label>
									<input type="number" id="abastecimentoValor" step="0.01" required min="0.01" placeholder="Ex: 250.75">
								</div>
								<div class="form-group">
									<label for="abastecimentoPosto">Posto de Abastecimento</label>
									<input type="text" id="abastecimentoPosto" required placeholder="Nome do posto">
								</div>
							</div>
							
							<div class="form-row">
								<div class="form-group">
									<label for="abastecimentoCombustivel">Tipo de Combustível</label>
									<select id="abastecimentoCombustivel" required>
										<option value="">Selecione o combustível...</option>
										<option value="GASOLINA">Gasolina Comum</option>
										<option value="GASOLINA_ADITIVADA">Gasolina Aditivada</option>
										<option value="ETANOL">Etanol</option>
										<option value="DIESEL">Diesel</option>
										<option value="DIESEL_S10">Diesel S10</option>
									</select>
								</div>
							</div>
						</div>
						
						<div id="saldoInsuficiente" class="error-message" style="display: none;">
							❌ Saldo insuficiente para realizar este abastecimento.
						</div>
						
						<button type="submit" class="btn-primary">
							<span class="btn-icon">⛽</span>
							Registar Abastecimento
						</button>
					</form>
				</div>
				
				<div class="form-section">
					<h2>📊 Histórico de Abastecimentos</h2>
					<div style="margin-bottom: 1rem; padding: 0.75rem; background: #f0f9ff; border-radius: 6px; border-left: 4px solid #1e3c72;">
						<strong>👤 Modo Individual:</strong> Visualizando apenas SEUS abastecimentos.
					</div>
					<div class="table-container">
						<table class="data-table">
							<thead>
								<tr>
									<th>Data</th>
									<th>Viatura</th>
									<th>Motorista</th>
									<th>Combustível</th>
									<th>Litros</th>
									<th>Valor (R$)</th>
									<th>KM</th>
									<th>Ações</th>
								</tr>
							</thead>
							<tbody id="historicoAbastecimentos">
								${abastecimentosDoUsuario.slice(-10).reverse().map(abastecimento => {
									// Formatar informação da viatura
									const viatura = this.viaturas.find(v => v.id === abastecimento.viatura_id);
									const placa = viatura?.placa || 'N/A';
									const patrimonio = viatura?.patrimonio || '';
									const modelo = viatura?.modelo || '';
									
									let viaturaInfo = placa;
									if (patrimonio) {
										viaturaInfo = `${patrimonio} - ${placa}`;
									}
									if (modelo && modelo !== 'N/A') {
										viaturaInfo += ` (${modelo})`;
									}
									
									// Formatar informação do motorista
									const motorista = this.motoristas.find(m => m.id === abastecimento.motorista_id);
									const graduacao = motorista?.graduacao || '';
									const nomeGuerra = motorista?.nome_guerra || '';
									const motoristaInfo = `${graduacao} ${nomeGuerra}`.trim() || 'N/A';
									
									// Verificar se é o último abastecimento do usuário
									const isUltimo = ultimoAbastecimento && ultimoAbastecimento.id === abastecimento.id;
									
									// Verificar se pode editar
									const podeEditar = isUltimo && this.verificarPodeEditarAbastecimento(abastecimento);
									
									return `
										<tr ${isUltimo ? 'style="background-color: #f0f8ff;"' : ''}>
											<td>${this.formatarDataDoBanco(abastecimento.data_abastecimento)}</td>
											<td><strong>${viaturaInfo}</strong></td>
											<td>${motoristaInfo}</td>
											<td>${abastecimento.combustivel}</td>
											<td>${parseFloat(abastecimento.litros).toFixed(1)}L</td>
											<td>R$ ${parseFloat(abastecimento.valor_total).toFixed(2)}</td>
											<td>${abastecimento.km_abastecimento}</td>
											<td>
												${podeEditar ? `
													<button class="btn-action btn-edit" onclick="frotaSystem.abrirModalEditarAbastecimento('${abastecimento.id}')" title="Editar KM e Valor (12h)">
														✏️
													</button>
												` : '-'}
											</td>
										</tr>
									`;
								}).join('')}
								${abastecimentosDoUsuario.length === 0 ? `
									<tr>
										<td colspan="8" style="text-align: center; padding: 2rem;">
											<div style="color: #6c757d;">
												<span style="font-size: 3rem;">⛽</span>
												<p>Nenhum abastecimento registrado</p>
												<small>Os abastecimentos aparecerão aqui</small>
											</div>
										</td>
									</tr>
								` : ''}
							</tbody>
						</table>
					</div>
				</div>
			</div>

			<!-- MODAL PARA EDITAR ABASTECIMENTO -->
			<div id="modalEditarAbastecimento" class="modal-overlay" style="display: none;">
				<div class="modal-content" style="max-width: 500px;">
					<h2>✏️ Editar Abastecimento</h2>
					<form id="formEditarAbastecimento">
						<input type="hidden" id="editarAbastecimentoId">
						<div class="form-grid">
							<div class="info-card" style="margin-bottom: 1rem;">
								<p><strong>⚠️ Atenção:</strong> Você pode editar o KM, Valor e Litros do abastecimento.</p>
								<p><small>Os demais dados são bloqueados para manter a integridade do registro.</small></p>
								<p><small>Tempo restante para edição: <span id="tempoRestanteModal"></span></small></p>
							</div>
							
							<div class="form-row">
								<div class="form-group">
									<label for="editarAbastecimentoKm">KM Atual da Viatura</label>
									<input type="number" id="editarAbastecimentoKm" required min="0" step="1">
								</div>
								<div class="form-group">
									<label for="editarAbastecimentoValor">Valor Total (R$)</label>
									<input type="number" id="editarAbastecimentoValor" step="0.01" required min="0.01">
								</div>
							</div>
							
							<!-- NOVO CAMPO: LITRAGEM -->
							<div class="form-row">
								<div class="form-group">
									<label for="editarAbastecimentoLitros">Quantidade de Litros</label>
									<input type="number" id="editarAbastecimentoLitros" step="0.01" required min="0.1" placeholder="Ex: 45.50">
									<small class="hint-text">Quantidade em litros abastecida</small>
								</div>
							</div>
							
							<div class="form-row">
								<div class="form-group full-width">
									<label>Informações do Abastecimento</label>
									<div class="readonly-info">
										<div><strong>Viatura:</strong> <span id="infoViatura"></span></div>
										<div><strong>Data/Hora:</strong> <span id="infoDataHora"></span></div>
										<div><strong>Combustível:</strong> <span id="infoCombustivel"></span></div>
										<div><strong>Litros:</strong> <span id="infoLitros"></span></div>
										<div><strong>Posto:</strong> <span id="infoPosto"></span></div>
										<div><strong>Saldo atual:</strong> <span id="infoSaldo"></span></div>
									</div>
								</div>
							</div>
						</div>
						<div style="display: flex; gap: 1rem;">
							<button type="submit" class="btn-primary">Salvar Alterações</button>
							<button type="button" class="btn-secondary" onclick="frotaSystem.fecharModalEditarAbastecimento()">Cancelar</button>
						</div>
					</form>
				</div>
			</div>
		`;

		// Preencher data atual (já está no HTML)
		// Configurar evento para atualizar saldo quando selecionar viatura
		document.getElementById('abastecimentoPlaca').addEventListener('change', (e) => {
			this.atualizarSaldoEKmViatura(e.target.value);
		});

		// Configurar máscara para o campo de hora
		this.configurarMascaraHora('abastecimentoHora');

		// Configurar formulário principal
		document.getElementById('abastecimentoForm').addEventListener('submit', (e) => {
			e.preventDefault();
			this.registrarAbastecimento();
		});

		// Configurar formulário de edição
		document.getElementById('formEditarAbastecimento').addEventListener('submit', (e) => {
			e.preventDefault();
			this.salvarEdicaoAbastecimento();
		});

		// Iniciar contador de tempo restante se houver abastecimento para editar
		if (podeEditarAbastecimento) {
			this.iniciarContadorTempoRestante(ultimoAbastecimento);
		}
	}

	// ADICIONE ESTAS FUNÇÕES AUXILIARES NA CLASSE:

	// Função para obter data atual no formato YYYY-MM-DD (local)
	getCurrentLocalDate() {
		const now = new Date();
		// Usar os métodos getFullYear, getMonth, getDate que retornam valores LOCAIS
		const ano = now.getFullYear();
		const mes = String(now.getMonth() + 1).padStart(2, '0');
		const dia = String(now.getDate()).padStart(2, '0');
		return `${ano}-${mes}-${dia}`;
	}

	// Função para obter hora atual no formato HH:MM (local)
	getCurrentLocalTime() {
		const now = new Date();
		// Usar getHours e getMinutes que retornam valores LOCAIS
		const hora = String(now.getHours()).padStart(2, '0');
		const minuto = String(now.getMinutes()).padStart(2, '0');
		return `${hora}:${minuto}`;
	}

	// Função para configurar máscara de hora
	configurarMascaraHora(elementId) {
		const input = document.getElementById(elementId);
		if (!input) return;
		
		input.addEventListener('input', function(e) {
			let value = this.value.replace(/\D/g, '');
			
			if (value.length > 4) {
				value = value.substring(0, 4);
			}
			
			if (value.length > 2) {
				this.value = value.substring(0, 2) + ':' + value.substring(2, 4);
			} else {
				this.value = value;
			}
		});
		
		// Validar hora ao perder o foco
		input.addEventListener('blur', function(e) {
			const value = this.value;
			if (value.length === 5) {
				const [hora, minuto] = value.split(':');
				const horaNum = parseInt(hora);
				const minutoNum = parseInt(minuto);
				
				if (horaNum < 0 || horaNum > 23 || minutoNum < 0 || minutoNum > 59) {
					this.classList.add('error');
					this.title = 'Hora inválida! Use formato 00:00 a 23:59';
				} else {
					this.classList.remove('error');
					this.title = '';
				}
			}
		});
	}
	// NOVA FUNÇÃO: Verificar se pode editar abastecimento (dentro de 12 horas)
	verificarPodeEditarAbastecimento(abastecimento) {
		if (!abastecimento || !abastecimento.created_at) {
			return false;
		}
		
		const agora = new Date();
		const criacao = new Date(abastecimento.created_at);
		const diferencaHoras = (agora - criacao) / (1000 * 60 * 60);
		
		// Permitir edição por 12 horas
		return diferencaHoras < 12;
	}

	// NOVA FUNÇÃO: Calcular tempo restante para edição
	calcularTempoRestanteEdicao(abastecimento) {
		if (!abastecimento || !abastecimento.created_at) {
			return 'Tempo esgotado';
		}
		
		const agora = new Date();
		const criacao = new Date(abastecimento.created_at);
		const diferencaMilissegundos = agora - criacao;
		const horasRestantes = 12 - (diferencaMilissegundos / (1000 * 60 * 60));
		
		if (horasRestantes <= 0) {
			return 'Tempo esgotado';
		}
		
		const horas = Math.floor(horasRestantes);
		const minutos = Math.floor((horasRestantes - horas) * 60);
		
		if (horas > 0) {
			return `${horas}h ${minutos}min`;
		} else {
			return `${minutos}min`;
		}
	}

	// NOVA FUNÇÃO: Iniciar contador de tempo restante
	iniciarContadorTempoRestante(abastecimento) {
		if (!abastecimento) return;
		
		const atualizarContador = () => {
			const tempoRestanteElement = document.getElementById('tempoRestanteEdicao');
			if (tempoRestanteElement) {
				const tempo = this.calcularTempoRestanteEdicao(abastecimento);
				tempoRestanteElement.textContent = tempo;
				
				// Se o tempo acabou, recarregar a página para remover o botão de edição
				if (tempo === 'Tempo esgotado') {
					setTimeout(() => {
						this.loadAbastecimentoPage(document.getElementById('contentArea'));
					}, 5000);
				}
			}
		};
		
		// Atualizar imediatamente
		atualizarContador();
		
		// Atualizar a cada minuto
		this.intervaloContadorAbastecimento = setInterval(atualizarContador, 60000);
	}

	// NOVA FUNÇÃO: Obter informações da viatura para abastecimento
	obterInfoViaturaParaAbastecimento(abastecimento) {
		if (!abastecimento || !abastecimento.viatura_id) {
			return 'N/E';
		}
		
		const viatura = this.viaturas.find(v => v.id === abastecimento.viatura_id);
		if (!viatura) {
			return 'N/E';
		}
		
		return `${viatura.patrimonio} - ${viatura.placa}`;
	}


	abrirModalEditarAbastecimento(abastecimentoId) {
		const abastecimento = this.abastecimentos.find(a => a.id === abastecimentoId);
		if (!abastecimento) {
			alert('Abastecimento não encontrado!');
			return;
		}

		// Verificar se ainda pode editar (dentro de 12 horas)
		if (!this.verificarPodeEditarAbastecimento(abastecimento)) {
			alert('O prazo de 12 horas para editar este abastecimento já expirou.');
			return;
		}

		// Buscar dados da viatura
		const viatura = this.viaturas.find(v => v.id === abastecimento.viatura_id);
		const saldoAtual = viatura ? (viatura.saldo || 0) : 0;

		// Preencher dados no modal
		document.getElementById('editarAbastecimentoId').value = abastecimentoId;
		document.getElementById('editarAbastecimentoKm').value = abastecimento.km_abastecimento;
		document.getElementById('editarAbastecimentoValor').value = abastecimento.valor_total;
		
		// NOVO: Preencher campo de litros
		document.getElementById('editarAbastecimentoLitros').value = abastecimento.litros;

		// Preencher informações readonly
		const viaturaInfo = viatura ? `${viatura.patrimonio} - ${viatura.placa} (${viatura.modelo})` : 'N/A';
		
		document.getElementById('infoViatura').textContent = viaturaInfo;
		document.getElementById('infoDataHora').textContent = 
			`${this.formatarDataDoBanco(abastecimento.data_abastecimento)} às ${abastecimento.hora_abastecimento}`;
		document.getElementById('infoCombustivel').textContent = abastecimento.combustivel;
		document.getElementById('infoLitros').textContent = `${parseFloat(abastecimento.litros).toFixed(1)}L`;
		document.getElementById('infoPosto').textContent = abastecimento.posto;
		document.getElementById('infoSaldo').textContent = `R$ ${saldoAtual.toFixed(2)}`;

		// Atualizar tempo restante no modal
		document.getElementById('tempoRestanteModal').textContent = 
			this.calcularTempoRestanteEdicao(abastecimento);

		// Mostrar modal
		document.getElementById('modalEditarAbastecimento').style.display = 'flex';
	}

	// FUNÇÃO CORRIGIDA: Salvar edição do abastecimento (COM LITRAGEM)
	async salvarEdicaoAbastecimento() {
		const abastecimentoId = document.getElementById('editarAbastecimentoId').value;
		const kmAbastecimento = parseInt(document.getElementById('editarAbastecimentoKm').value);
		const valorTotal = parseFloat(document.getElementById('editarAbastecimentoValor').value);
		const litrosAbastecimento = parseFloat(document.getElementById('editarAbastecimentoLitros').value);

		// Buscar o abastecimento para verificar tempo
		const abastecimento = this.abastecimentos.find(a => a.id === abastecimentoId);
		if (!abastecimento) {
			alert('Abastecimento não encontrado!');
			return;
		}

		// Verificar se ainda pode editar (dentro de 12 horas)
		if (!this.verificarPodeEditarAbastecimento(abastecimento)) {
			alert('O prazo de 12 horas para editar este abastecimento já expirou.');
			this.fecharModalEditarAbastecimento();
			this.loadAbastecimentoPage(document.getElementById('contentArea'));
			return;
		}

		// Validações
		if (!kmAbastecimento || kmAbastecimento < 0) {
			alert('Por favor, informe um KM válido!');
			return;
		}

		if (!valorTotal || valorTotal <= 0) {
			alert('Por favor, informe um valor válido!');
			return;
		}

		// VALIDAÇÃO DE LITROS (NOVA)
		if (!litrosAbastecimento || litrosAbastecimento <= 0) {
			alert('Por favor, informe uma quantidade de litros válida!');
			return;
		}

		try {
			const abastecimentoAtual = this.abastecimentos.find(a => a.id === abastecimentoId);
			if (!abastecimentoAtual) {
				alert('Abastecimento não encontrado!');
				return;
			}

			const valorAntigo = parseFloat(abastecimentoAtual.valor_total);
			const litrosAntigo = parseFloat(abastecimentoAtual.litros);
			const diferencaValor = valorTotal - valorAntigo;
			const diferencaLitros = litrosAbastecimento - litrosAntigo;

			// Mostrar confirmação se houver alteração
			let mensagemConfirmacao = '';
			if (diferencaValor !== 0) {
				mensagemConfirmacao += `O valor ${diferencaValor > 0 ? 'aumentou' : 'diminuiu'} em R$ ${Math.abs(diferencaValor).toFixed(2)}.\n`;
			}
			if (diferencaLitros !== 0) {
				mensagemConfirmacao += `A quantidade de litros ${diferencaLitros > 0 ? 'aumentou' : 'diminuiu'} em ${Math.abs(diferencaLitros).toFixed(1)}L.\n`;
			}
			
			if (mensagemConfirmacao !== '') {
				mensagemConfirmacao += '\nDeseja continuar?';
				if (!confirm(mensagemConfirmacao)) {
					return;
				}
			}

			// CORREÇÃO: Incluir litros no objeto de atualização
			const result = await DataService.updateAbastecimento(abastecimentoId, {
				km_abastecimento: kmAbastecimento,
				valor_total: valorTotal,
				litros: litrosAbastecimento // CAMPO ADICIONADO AQUI
			});

			if (result.success) {
				// Atualizar localmente o abastecimento
				const abastecimentoIndex = this.abastecimentos.findIndex(a => a.id === abastecimentoId);
				if (abastecimentoIndex !== -1) {
					this.abastecimentos[abastecimentoIndex].km_abastecimento = kmAbastecimento;
					this.abastecimentos[abastecimentoIndex].valor_total = valorTotal;
					this.abastecimentos[abastecimentoIndex].litros = litrosAbastecimento; // ATUALIZAR LITROS LOCALMENTE
				}

				// Atualizar o saldo da viatura localmente
				const viaturaId = abastecimentoAtual.viatura_id;
				const viaturaIndex = this.viaturas.findIndex(v => v.id === viaturaId);
				if (viaturaIndex !== -1) {
					// Se o backend não retornou o novo saldo, calcular localmente
					if (result.novo_saldo !== undefined) {
						this.viaturas[viaturaIndex].saldo = result.novo_saldo;
					} else {
						// Cálculo de fallback
						this.viaturas[viaturaIndex].saldo = (this.viaturas[viaturaIndex].saldo || 0) - diferencaValor;
					}
				}

				// Fechar modal e recarregar a página
				this.fecharModalEditarAbastecimento();
				
				let mensagemSucesso = 'Abastecimento atualizado com sucesso!';
				
				if (diferencaValor !== 0) {
					const acao = diferencaValor > 0 ? 'reduzido' : 'aumentado';
					mensagemSucesso += `\nSaldo da viatura ${acao} em R$ ${Math.abs(diferencaValor).toFixed(2)}.`;
					
					if (result.novo_saldo !== undefined) {
						mensagemSucesso += `\nNovo saldo: R$ ${result.novo_saldo.toFixed(2)}`;
					}
				}
				
				if (diferencaLitros !== 0) {
					mensagemSucesso += `\nLitros ajustado para: ${litrosAbastecimento.toFixed(1)}L`;
				}
				
				alert(mensagemSucesso);
				
				// Recarregar a página para atualizar todos os dados
				this.loadAbastecimentoPage(document.getElementById('contentArea'));
			} else {
				alert('Erro ao atualizar abastecimento: ' + (result.message || 'Tente novamente.'));
			}
		} catch (error) {
			console.error('Erro ao atualizar abastecimento:', error);
			alert('Erro ao atualizar abastecimento. Tente novamente.');
		}
	}
	// ADICIONE esta função para limpar o intervalo quando necessário:
	limparIntervaloContadorAbastecimento() {
		if (this.intervaloContadorAbastecimento) {
			clearInterval(this.intervaloContadorAbastecimento);
			this.intervaloContadorAbastecimento = null;
		}
	}
	
	
	// FUNÇÃO AUXILIAR: Obter abastecimentos com base no tipo de usuário
	obterAbastecimentosFiltrados() {
		const user = auth.getCurrentUser();
		if (!user) return [];
		
		if (user.isAdmin) {
			// Administrador: ver todos os abastecimentos
			return this.abastecimentos;
		} else {
			// Motorista: ver apenas seus próprios abastecimentos
			return this.abastecimentos.filter(
				abastecimento => abastecimento.motorista_id === user.id
			);
		}
	}
	//#######################################################################################
	//	Aqui estou fazendo teste adicionando essas funções para carretar o km do ultimo abastecimento para ser exibino em um novo abastecimento
	//#######################################################################################
	
	
	// NOVA FUNÇÃO: Buscar último KM da viatura selecionada
	async buscarUltimoKmViatura(viaturaId) {
		if (!viaturaId) {
			document.getElementById('ultimoKmAbastecimento').value = '';
			document.getElementById('ultimoKmAbastecimento').placeholder = 'Selecione uma viatura';
			return;
		}

		try {
			// Buscar abastecimentos da viatura específica
			const abastecimentosViatura = this.abastecimentos
				.filter(abastecimento => abastecimento.viatura_id === viaturaId)
				.sort((a, b) => new Date(b.data_abastecimento + ' ' + b.hora_abastecimento) - 
								 new Date(a.data_abastecimento + ' ' + a.hora_abastecimento));

			if (abastecimentosViatura.length > 0) {
				// Pegar o último abastecimento (mais recente)
				const ultimoAbastecimento = abastecimentosViatura[0];
				document.getElementById('ultimoKmAbastecimento').value = ultimoAbastecimento.km_abastecimento;
				document.getElementById('ultimoKmAbastecimento').placeholder = '';
				
				// Atualizar também o KM atual da viatura se estiver vazio
				//const kmAtualInput = document.getElementById('abastecimentoKm');
				//if (!kmAtualInput.value || kmAtualInput.value.trim() === '') {
				//	kmAtualInput.value = ultimoAbastecimento.km_abastecimento;
				//}
			} else {
				document.getElementById('ultimoKmAbastecimento').value = '';
				document.getElementById('ultimoKmAbastecimento').placeholder = 'Nenhum abastecimento registrado';
			}
		} catch (error) {
			console.error('Erro ao buscar último KM:', error);
			document.getElementById('ultimoKmAbastecimento').value = '';
			document.getElementById('ultimoKmAbastecimento').placeholder = 'Erro ao carregar';
		}
}

	// FUNÇÃO AUXILIAR: Obter abastecimentos do usuário atual
	obterAbastecimentosUsuario() {
		const user = auth.getCurrentUser();
		if (!user) return [];
		
		return this.abastecimentos.filter(
			abastecimento => abastecimento.motorista_id === user.id
		);
	}

	// FUNÇÃO AUXILIAR: Verificar se usuário pode editar abastecimento
	podeEditarAbastecimento(abastecimentoId) {
		const user = auth.getCurrentUser();
		if (!user) return false;
		
		const abastecimento = this.abastecimentos.find(a => a.id === abastecimentoId);
		if (!abastecimento) return false;
		
		// Administradores podem editar qualquer abastecimento
		if (user.isAdmin) return true;
		
		// Motoristas só podem editar seus próprios abastecimentos
		return abastecimento.motorista_id === user.id;
	}

	// FUNÇÃO AUXILIAR: Contar abastecimentos por usuário
	contarAbastecimentosUsuario() {
		const user = auth.getCurrentUser();
		if (!user) return { total: 0, meus: 0 };
		
		const totalAbastecimentos = this.abastecimentos.length;
		const meusAbastecimentos = this.abastecimentos.filter(
			a => a.motorista_id === user.id
		).length;
		
		return { total: totalAbastecimentos, meus: meusAbastecimentos };
	}

	// FUNÇÃO AUXILIAR: Obter estatísticas de abastecimentos filtradas
	obterEstatisticasAbastecimentosFiltradas() {
		const user = auth.getCurrentUser();
		let abastecimentosFiltrados;
		
		if (user && user.isAdmin) {
			abastecimentosFiltrados = this.abastecimentos;
		} else if (user) {
			abastecimentosFiltrados = this.abastecimentos.filter(
				a => a.motorista_id === user.id
			);
		} else {
			abastecimentosFiltrados = [];
		}
		
		if (abastecimentosFiltrados.length === 0) {
			return {
				total: 0,
				valorTotal: 0,
				litrosTotal: 0,
				mediaPorLitro: 0
			};
		}
		
		const valorTotal = abastecimentosFiltrados.reduce(
			(sum, a) => sum + parseFloat(a.valor_total || 0), 0
		);
		
		const litrosTotal = abastecimentosFiltrados.reduce(
			(sum, a) => sum + parseFloat(a.litros || 0), 0
		);
		
		const mediaPorLitro = litrosTotal > 0 ? valorTotal / litrosTotal : 0;
		
		return {
			total: abastecimentosFiltrados.length,
			valorTotal: valorTotal.toFixed(2),
			litrosTotal: litrosTotal.toFixed(1),
			mediaPorLitro: mediaPorLitro.toFixed(2)
		};
	}

	// FUNÇÃO AUXILIAR: Verificar permissão para visualizar abastecimento específico
	temPermissaoParaVisualizarAbastecimento(abastecimentoId) {
		const user = auth.getCurrentUser();
		if (!user) return false;
		
		const abastecimento = this.abastecimentos.find(a => a.id === abastecimentoId);
		if (!abastecimento) return false;
		
		// Administradores podem ver todos
		if (user.isAdmin) return true;
		
		// Motoristas só podem ver os próprios
		return abastecimento.motorista_id === user.id;
	}

	// FUNÇÃO AUXILIAR: Obter resumo de abastecimentos para dashboard
	obterResumoAbastecimentosDashboard() {
		const user = auth.getCurrentUser();
		if (!user) return null;
		
		if (user.isAdmin) {
			// Admin: resumo geral
			const hoje = this.obterDataAtualFormatada();
			const abastecimentosHoje = this.abastecimentos.filter(
				a => a.data_abastecimento === hoje
			).length;
			
			const valorHoje = this.abastecimentos
				.filter(a => a.data_abastecimento === hoje)
				.reduce((sum, a) => sum + parseFloat(a.valor_total || 0), 0)
				.toFixed(2);
			
			return {
				tipo: 'admin',
				totalGeral: this.abastecimentos.length,
				hoje: abastecimentosHoje,
				valorHoje: `R$ ${valorHoje}`,
				mensagem: `${abastecimentosHoje} abastecimentos hoje`
			};
		} else {
			// Motorista: resumo pessoal
			const meusAbastecimentos = this.abastecimentos.filter(
				a => a.motorista_id === user.id
			);
			
			const hoje = this.obterDataAtualFormatada();
			const meusHoje = meusAbastecimentos.filter(
				a => a.data_abastecimento === hoje
			).length;
			
			return {
				tipo: 'motorista',
				total: meusAbastecimentos.length,
				hoje: meusHoje,
				mensagem: `${meusHoje} abastecimento(s) hoje`
			};
		}
	}

	// FUNÇÃO AUXILIAR: Obter abastecimentos recentes (com filtro de usuário)
	obterAbastecimentosRecentes(limite = 10) {
		const user = auth.getCurrentUser();
		let abastecimentosFiltrados;
		
		if (user && user.isAdmin) {
			// Admin: todos os abastecimentos
			abastecimentosFiltrados = this.abastecimentos;
		} else if (user) {
			// Motorista: apenas os próprios
			abastecimentosFiltrados = this.abastecimentos.filter(
				a => a.motorista_id === user.id
			);
		} else {
			abastecimentosFiltrados = [];
		}
		
		// Ordenar por data mais recente e limitar
		return abastecimentosFiltrados
			.sort((a, b) => new Date(b.data_abastecimento + ' ' + b.hora_abastecimento) - 
							 new Date(a.data_abastecimento + ' ' + a.hora_abastecimento))
			.slice(0, limite);
	}

	// FUNÇÃO AUXILIAR: Validar acesso à edição de abastecimento
	validarAcessoEdicaoAbastecimento(abastecimentoId) {
		const user = auth.getCurrentUser();
		if (!user) {
			alert('Você precisa estar logado para editar um abastecimento.');
			return false;
		}
		
		const abastecimento = this.abastecimentos.find(a => a.id === abastecimentoId);
		if (!abastecimento) {
			alert('Abastecimento não encontrado.');
			return false;
		}
		
		// Administradores podem editar qualquer abastecimento
		if (user.isAdmin) return true;
		
		// Motoristas só podem editar seus próprios abastecimentos
		if (abastecimento.motorista_id !== user.id) {
			alert('Você só pode editar seus próprios abastecimentos.');
			return false;
		}
		
		// Verificar se é o último abastecimento do usuário
		const ultimoAbastecimento = this.obterUltimoAbastecimentoUsuario();
		if (!ultimoAbastecimento || ultimoAbastecimento.id !== abastecimentoId) {
			alert('Você só pode editar seu último abastecimento registrado.');
			return false;
		}
		
		return true;
	}
	
	// FUNÇÃO CORRIGIDA: Abrir modal para editar abastecimento com verificação de tempo
	abrirModalEditarAbastecimento(abastecimentoId) {
    const abastecimento = this.abastecimentos.find(a => a.id === abastecimentoId);
    if (!abastecimento) {
        alert('Abastecimento não encontrado!');
        return;
    }

    // Verificar se ainda pode editar (dentro de 12 horas)
    if (!this.verificarPodeEditarAbastecimento(abastecimento)) {
        alert('O prazo de 12 horas para editar este abastecimento já expirou.');
        return;
    }

    // Buscar dados da viatura
    const viatura = this.viaturas.find(v => v.id === abastecimento.viatura_id);
    const saldoAtual = viatura ? (viatura.saldo || 0) : 0;

    // Preencher dados no modal
    document.getElementById('editarAbastecimentoId').value = abastecimentoId;
    document.getElementById('editarAbastecimentoKm').value = abastecimento.km_abastecimento;
    document.getElementById('editarAbastecimentoValor').value = abastecimento.valor_total;
    
    // CORREÇÃO: Preencher campo de litros corretamente
    const litros = parseFloat(abastecimento.litros);
    document.getElementById('editarAbastecimentoLitros').value = !isNaN(litros) ? litros.toFixed(1) : '';

    // Preencher informações readonly
    const viaturaInfo = viatura ? `${viatura.patrimonio} - ${viatura.placa} (${viatura.modelo})` : 'N/A';
    
    document.getElementById('infoViatura').textContent = viaturaInfo;
    document.getElementById('infoDataHora').textContent = 
        `${this.formatarDataDoBanco(abastecimento.data_abastecimento)} às ${abastecimento.hora_abastecimento}`;
    document.getElementById('infoCombustivel').textContent = abastecimento.combustivel;
    document.getElementById('infoLitros').textContent = `${parseFloat(abastecimento.litros).toFixed(1)}L`;
    document.getElementById('infoPosto').textContent = abastecimento.posto;
    document.getElementById('infoSaldo').textContent = `R$ ${saldoAtual.toFixed(2)}`;

    // Atualizar tempo restante no modal
    document.getElementById('tempoRestanteModal').textContent = 
        this.calcularTempoRestanteEdicao(abastecimento);

    // Mostrar modal
    document.getElementById('modalEditarAbastecimento').style.display = 'flex';
}
	
	// FUNÇÃO: Fechar modal de edição
	fecharModalEditarAbastecimento() {
		document.getElementById('modalEditarAbastecimento').style.display = 'none';
	}
	
	// FUNÇÃO AUXILIAR: Buscar dados completos do abastecimento
	async carregarDadosCompletosAbastecimentos() {
		try {
			const abastecimentos = await DataService.getAbastecimentos();
			
			// Para cada abastecimento, buscar dados adicionais se necessário
			for (let abastecimento of abastecimentos) {
				// Se não tiver dados da viatura, buscar separadamente
				if (!abastecimento.placa && abastecimento.viatura_id) {
					const viatura = this.viaturas.find(v => v.id === abastecimento.viatura_id);
					if (viatura) {
						abastecimento.placa = viatura.placa;
						abastecimento.patrimonio = viatura.patrimonio;
						abastecimento.modelo = viatura.modelo;
					}
				}
				
				// Se não tiver dados do motorista, buscar separadamente
				if (!abastecimento.nome_guerra && abastecimento.motorista_id) {
					const motorista = this.motoristas.find(m => m.id === abastecimento.motorista_id);
					if (motorista) {
						abastecimento.graduacao = motorista.graduacao;
						abastecimento.nome_guerra = motorista.nome_guerra;
						abastecimento.matricula = motorista.matricula;
					}
				}
			}
			
			return abastecimentos;
		} catch (error) {
			console.error('Erro ao carregar dados completos dos abastecimentos:', error);
			return this.abastecimentos;
		}
	}
	
	// NOVA FUNÇÃO: Gerar histórico de abastecimentos
	async gerarHistoricoAbastecimentos() {
		try {
			// Buscar abastecimentos mais recentes
			const abastecimentosRecentes = this.abastecimentos
				.slice(-10)
				.reverse();

			if (abastecimentosRecentes.length === 0) {
				return `
					<tr>
						<td colspan="6" style="text-align: center; padding: 2rem;">
							<div style="color: #6c757d;">
								<span style="font-size: 3rem;">⛽</span>
								<p>Nenhum abastecimento registrado</p>
								<small>Os abastecimentos aparecerão aqui</small>
							</div>
						</td>
					</tr>
				`;
			}

			return abastecimentosRecentes.map(abastecimento => {
				// DEBUG: Verificar a estrutura dos dados
				console.log('🔍 Dados do abastecimento:', abastecimento);
				
				// Buscar a viatura correspondente
				const viatura = this.viaturas.find(v => v.id === abastecimento.viatura_id);
				console.log('🔍 Viatura encontrada:', viatura);
				
				const patrimonio = viatura ? viatura.patrimonio : 'N/E';
				console.log('🔍 Patrimônio:', patrimonio);

				return `
					<tr>
						<td>${this.formatarDataDoBanco(abastecimento.data_abastecimento)}</td>
						<td><strong>${patrimonio}</strong></td>
						<td>${abastecimento.combustivel}</td>
						<td>${abastecimento.litros}L</td>
						<td>R$ ${parseFloat(abastecimento.valor_total).toFixed(2)}</td>
						<td>${abastecimento.km_abastecimento}</td>
					</tr>
				`;
			}).join('');
		} catch (error) {
			console.error('❌ Erro ao gerar histórico de abastecimentos:', error);
			return `
				<tr>
					<td colspan="6" style="text-align: center; color: #dc2626;">
						Erro ao carregar histórico
					</td>
				</tr>
			`;
		}
	}

	// FUNÇÃO MODIFICADA: Atualizar saldo e último KM da viatura
	atualizarSaldoEKmViatura(viaturaId) {
		console.log('🔍 Atualizando saldo e KM para viatura ID:', viaturaId);
		const viatura = this.viaturas.find(v => v.id === viaturaId);
		const saldoElement = document.getElementById('abastecimentoSaldo');
		
		if (viatura && saldoElement) {
			const saldoFormatado = viatura.saldo?.toFixed(2) || '0.00';
			saldoElement.value = `R$ ${saldoFormatado}`;
			console.log('🔍 Saldo atualizado para:', saldoFormatado);
		} else {
			console.error('❌ Viatura não encontrada ou elemento de saldo não existe');
		}
		
		// Atualizar também o último KM
		this.buscarUltimoKmViatura(viaturaId);
	}
	
	// FUNÇÃO: Atualizar saldo da viatura (mantida para compatibilidade)
	atualizarSaldoViatura(viaturaId) {
		console.log('🔍 Atualizando saldo para viatura ID:', viaturaId);
		const viatura = this.viaturas.find(v => v.id === viaturaId);
		const saldoElement = document.getElementById('abastecimentoSaldo');
		
		if (viatura && saldoElement) {
			const saldoFormatado = viatura.saldo?.toFixed(2) || '0.00';
			saldoElement.value = `R$ ${saldoFormatado}`;
			console.log('🔍 Saldo atualizado para:', saldoFormatado);
		} else {
			console.error('❌ Viatura não encontrada ou elemento de saldo não existe');
		}
	}

	// FUNÇÃO CORRIGIDA: Registrar abastecimento COM TRATAMENTO DE FUSO HORÁRIO
	async registrarAbastecimento() {
		const user = auth.getCurrentUser();
		const viaturaId = document.getElementById('abastecimentoPlaca').value;
		const viatura = this.viaturas.find(v => v.id === viaturaId);
		
		if (!viatura) {
			alert('Viatura não encontrada.');
			return;
		}

		// Validar hora
		const horaInput = document.getElementById('abastecimentoHora').value;
		const validacaoHora = this.validarHora(horaInput);
		if (!validacaoHora.valido) {
			alert(validacaoHora.mensagem);
			return;
		}

		const valorAbastecimento = parseFloat(document.getElementById('abastecimentoValor').value);
		
		if (valorAbastecimento > (viatura.saldo || 0)) {
			document.getElementById('saldoInsuficiente').style.display = 'block';
			return;
		}

		// CORREÇÃO: TRATAMENTO CORRETO DE DATA/HORA LOCAL (BRASÍLIA)
		const dataAbastecimentoInput = document.getElementById('abastecimentoData').value;
		const horaAbastecimentoInput = horaInput;
		
		// Se não foi informada data, usar a data atual LOCAL
		let dataAbastecimentoLocal;
		if (!dataAbastecimentoInput) {
			dataAbastecimentoLocal = this.getCurrentLocalDate();
		} else {
			dataAbastecimentoLocal = dataAbastecimentoInput;
		}
		
		// CORREÇÃO: Criar data/hora local corretamente
		// Combinar data e hora para criar um objeto Date no fuso horário local
		const [ano, mes, dia] = dataAbastecimentoLocal.split('-');
		const [hora, minuto] = horaAbastecimentoInput.split(':');
		
		// Criar data local (Brasília)
		const dataHoraLocal = new Date(ano, mes - 1, dia, hora, minuto, 0);
		
		// Validar se a data não é no futuro (usando horário local)
		const dataAtualLocal = new Date();
		if (dataHoraLocal > dataAtualLocal) {
			if (!confirm('A data/hora selecionada é no futuro. Deseja continuar?')) {
				return;
			}
		}

		// Converter para o formato que o banco espera (YYYY-MM-DD)
		const dataParaBanco = this.formatDateForDatabase(dataHoraLocal);

		// Registrar com data/hora LOCAL
		const abastecimento = {
			viatura_id: viaturaId,
			motorista_id: user.id,
			// CORREÇÃO: Salvar data no formato YYYY-MM-DD (data local)
			data_abastecimento: dataParaBanco,
			// CORREÇÃO: Salvar hora no formato HH:MM (hora local)
			hora_abastecimento: horaAbastecimentoInput,
			km_abastecimento: document.getElementById('abastecimentoKm').value,
			litros: document.getElementById('abastecimentoLitros').value,
			valor_total: valorAbastecimento,
			posto: document.getElementById('abastecimentoPosto').value,
			combustivel: document.getElementById('abastecimentoCombustivel').value,
			// Adicionar timestamp em UTC para referência
			created_at: new Date().toISOString(),
			updated_at: new Date().toISOString()
		};

		console.log('🔍 [registrarAbastecimento] Dados a serem enviados:', {
			...abastecimento,
			data_local_brasilia: dataParaBanco,
			hora_local_brasilia: horaAbastecimentoInput,
			data_hora_completa_local: dataHoraLocal.toLocaleString('pt-BR'),
			timestamp_utc: new Date().toISOString()
		});

		try {
			// Salvar abastecimento no SQLite
			const result = await DataService.createAbastecimento(abastecimento);
			
			if (result.success) {
				// Atualizar saldo da viatura no SQLite
				const novoSaldo = (viatura.saldo || 0) - valorAbastecimento;
				await DataService.updateViatura(viaturaId, {
					...viatura,
					saldo: novoSaldo
				});

				// Atualizar localmente
				viatura.saldo = novoSaldo;
				abastecimento.id = result.id;
				this.abastecimentos.push(abastecimento);

				// Mensagem informando a data/hora local
				alert(`✅ Abastecimento registrado com sucesso!\n` +
					  `Data: ${this.formatDateForDisplay(dataParaBanco)}\n` +
					  `Hora: ${horaAbastecimentoInput}\n` +
					  `Saldo atualizado: R$ ${novoSaldo.toFixed(2)}`);
				
				// Resetar campos
				this.resetarCamposAbastecimento();
				
				// Atualizar saldo exibido
				this.atualizarSaldoEKmViatura(viaturaId);
				
				// Recarregar histórico
				this.loadAbastecimentoPage(document.getElementById('contentArea'));
			} else {
				alert('Erro ao registrar abastecimento: ' + (result.message || 'Tente novamente.'));
			}
		} catch (error) {
			console.error('Erro ao registrar abastecimento:', error);
			alert('Erro ao registrar abastecimento. Tente novamente.');
		}
	}

	// ADICIONE ESTAS FUNÇÕES AUXILIARES:

	// Função para obter data atual no formato local (YYYY-MM-DD)
	getCurrentLocalDate() {
		const now = new Date();
		// Usar métodos locais para evitar problemas de fuso horário
		const ano = now.getFullYear();
		const mes = String(now.getMonth() + 1).padStart(2, '0');
		const dia = String(now.getDate()).padStart(2, '0');
		return `${ano}-${mes}-${dia}`;
	}

	// Função para formatar data para o banco de dados (YYYY-MM-DD)
	formatDateForDatabase(date) {
		const ano = date.getFullYear();
		const mes = String(date.getMonth() + 1).padStart(2, '0');
		const dia = String(date.getDate()).padStart(2, '0');
		return `${ano}-${mes}-${dia}`;
	}

	// Função para formatar data para exibição (DD/MM/YYYY)
	formatDateForDisplay(dateString) {
		const [ano, mes, dia] = dateString.split('-');
		return `${dia}/${mes}/${ano}`;
	}

	// Função para resetar campos do formulário
	resetarCamposAbastecimento() {
		document.getElementById('abastecimentoKm').value = '';
		document.getElementById('abastecimentoLitros').value = '';
		document.getElementById('abastecimentoValor').value = '';
		document.getElementById('abastecimentoPosto').value = '';
		document.getElementById('abastecimentoCombustivel').selectedIndex = 0;
		
		// Usar data e hora atuais locais
		document.getElementById('abastecimentoData').value = this.getCurrentLocalDate();
		document.getElementById('abastecimentoHora').value = this.getCurrentLocalTime();
	}

	// Função para obter hora atual local (HH:MM)
	getCurrentLocalTime() {
		const now = new Date();
		const hora = String(now.getHours()).padStart(2, '0');
		const minuto = String(now.getMinutes()).padStart(2, '0');
		return `${hora}:${minuto}`;
	}
	
	
	// FUNÇÃO CORRIGIDA: Carregar página de comunicação de avaria
	async loadAvariaPage(container) {
		const user = auth.getCurrentUser();
		
		// Obter hora atual do sistema local
		const agoraSistema = new Date();
		const horaFormatada = String(agoraSistema.getHours()).padStart(2, '0');
		const minutosFormatados = String(agoraSistema.getMinutes()).padStart(2, '0');
		const horaAtualSistema = `${horaFormatada}:${minutosFormatados}`;
		
		// Buscar última avaria do usuário
		const ultimaAvaria = this.obterUltimaAvariaUsuario();
		const podeEditarAvaria = ultimaAvaria && this.verificarPodeEditarAvaria(ultimaAvaria);
		
		container.innerHTML = `
			<div class="page-content fade-in">
				<!-- BOTÃO DE EDITAR ÚLTIMA COMUNICAÇÃO (SE APLICÁVEL) -->
				${podeEditarAvaria ? this.gerarAlertaEdicaoAvaria(ultimaAvaria) : ''}
				
				<!-- FORMULÁRIO PARA NOVA COMUNICAÇÃO (SEMPRE VISÍVEL) -->
				<div class="form-section">
					<h2>🔧 Comunicação de Avaria</h2>
					<form id="avariaForm">
						<div class="form-grid">
							<h3>📅 Dados da Viatura e Ocorrência</h3>
							<div class="form-row">
								<div class="form-group">
									<label for="avariaData">Data da Verificação</label>
									<input type="date" id="avariaData" required>
								</div>
								<div class="form-group">
									<label for="avariaTipoViatura">Modelo/Viatura</label>
									<input type="text" id="avariaTipoViatura" required placeholder="Ex: XR300, Parati, Fox, Amarok...">
								</div>
							</div>
							
							<div class="form-row">
								<div class="form-group">
									<label for="avariaPlaca">Placa</label>
									<input type="text" id="avariaPlaca" required placeholder="ABC-1234" class="placa-mask">
								</div>
								<div class="form-group">
									<label for="avariaPatrimonio">Patrimônio</label>
									<input type="text" id="avariaPatrimonio" required placeholder="Número do patrimônio">
								</div>
								<div class="form-group">
									<label for="avariaKmAtual">KM Atual da Viatura</label>
									<input type="number" id="avariaKmAtual" required min="0" step="1" placeholder="Quilometragem atual">
								</div>
							</div>

							<!-- ====== ÁREA DE UPLOAD DE FOTOS ====== -->
							<h3>📸 Fotos da Avaria (Opcional)</h3>
							<div class="form-row">
								<div class="form-group full-width">
									<div class="upload-section" style="background: #f8f9fa; padding: 20px; border-radius: 8px; border: 2px dashed #ddd;">
										<div style="text-align: center; margin-bottom: 15px;">
											<div style="font-size: 40px; color: #3498db;">📷</div>
											<h4 style="margin: 10px 0 5px 0; color: #2c3e50;">Adicionar Fotos</h4>
											<p style="color: #7f8c8d; margin: 0 0 15px 0;">
												Você pode adicionar até 5 fotos (máximo 15MB cada)
											</p>
										</div>
										
										<!-- Input de arquivo -->
										<input type="file" 
											   id="fotosAvaria" 
											   multiple 
											   accept="image/jpeg,image/png,image/gif,image/webp" 
											   style="display: block; margin: 0 auto 15px auto; padding: 10px; border: 1px solid #ddd; border-radius: 4px; background: white; width: 100%; max-width: 300px;">
										
										<!-- Contador de arquivos -->
										<div id="fileCounter" style="text-align: center; color: #7f8c8d; font-size: 14px; margin-bottom: 15px;">
											0 fotos selecionadas
										</div>
										
										<!-- Preview das fotos -->
										<div id="previewContainer" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 10px; margin-top: 15px;"></div>
										
										<!-- Instruções -->
										<div style="background: #e8f4ff; padding: 10px; border-radius: 4px; margin-top: 15px; border-left: 4px solid #3498db;">
											<p style="margin: 0; font-size: 12px; color: #2c3e50;">
												<strong>Formatos aceitos:</strong> JPG, PNG, GIF, WebP<br>
												<strong>Tamanho máximo:</strong> 15MB por foto<br>
												<strong>Quantidade máxima:</strong> 5 fotos
											</p>
										</div>
									</div>
								</div>
							</div>
							<!-- ====== FIM DA ÁREA DE UPLOAD ====== -->

							<h3>🔍 Problemas Identificados</h3>
							<div class="form-row">
								<div class="form-group full-width">
									<div class="avaria-list">
										<div class="avaria-item">
											<input type="text" class="avaria-descricao" placeholder="Descreva o problema..." required>
											<button type="button" class="btn-remove-avaria" onclick="frotaSystem.removerAvaria(this)">✕</button>
										</div>
									</div>
									<button type="button" class="btn-secondary" onclick="frotaSystem.adicionarAvaria()">
										<span class="btn-icon">+</span>
										Adicionar Outro Problema
									</button>
								</div>
							</div>

							<div class="form-row">
								<div class="form-group full-width">
									<label for="avariaObservacoes">Observações / Relato do Motorista</label>
									<textarea id="avariaObservacoes" placeholder="Descreva com mais detalhes o que aconteceu, condições da via, etc..." rows="4"></textarea>
								</div>
							</div>

							<h3>👤 Dados do Relator</h3>
							<div class="form-row">
								<div class="form-group">
									<label for="avariaAssinatura">Nome Completo</label>
									<input type="text" id="avariaAssinatura" required placeholder="Seu nome completo" readonly>
								</div>
							</div>
							
							<div class="form-row">
								<div class="form-group">
									<label for="avariaGrad">Graduação</label>
									<input type="text" id="avariaGrad" value="${user?.graduacao || ''}" readonly>
								</div>
								<div class="form-group">
									<label for="avariaMatricula">Matrícula</label>
									<input type="text" id="avariaMatricula" value="${user?.matricula || ''}" readonly>
								</div>
								<div class="form-group">
									<label for="avariaNome">Nome de Guerra</label>
									<input type="text" id="avariaNome" value="${user?.nomeGuerra || ''}" readonly>
								</div>
							</div>

							<div class="form-row">
								<div class="form-group">
									<label for="avariaHora">Hora da Verificação (HH:MM)</label>
									<input type="text" id="avariaHora" required 
										   pattern="[0-2][0-9]:[0-5][0-9]" 
										   placeholder="HH:MM" 
										   title="Formato: 00:00 a 23:59"
										   maxlength="5"
										   value="${horaAtualSistema}">
									<small class="hint-text">Formato: 00:00 a 23:59</small>
								</div>
							</div>
						</div>
						
						<div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0;">
							<div id="avariaError" style="display: none; background: #fee; color: #c00; padding: 10px; border-radius: 4px; margin-bottom: 10px;"></div>
							<div id="avariaSuccess" style="display: none; background: #dfd; color: #080; padding: 10px; border-radius: 4px; margin-bottom: 10px;"></div>
							
							<button type="submit" class="btn-primary">
								<span class="btn-icon">⚠️</span>
								Enviar Comunicação de Avaria
							</button>
							<p style="margin-top: 10px; font-size: 12px; color: #666; text-align: center;">
								⚠️ As fotos são opcionais. Você pode enviar até 5 fotos de no máximo 15MB cada.
							</p>
						</div>
					</form>
				</div>

				<!-- MODAL PARA EDITAR AVARIA (MESMO CÓDIGO ANTERIOR) -->
				<div id="modalEditarAvaria" class="modal-overlay" style="display: none;">
					<div class="modal-content" style="max-width: 600px; max-height: 90vh; overflow-y: auto;">
						<h2>✏️ Editar Comunicação de Avaria</h2>
						<form id="formEditarAvaria">
							<input type="hidden" id="editarAvariaId">
							<div class="form-grid">
								<div class="info-card" style="margin-bottom: 1rem; background: #e0f7fa; border-left: 4px solid #00bcd4;">
									<p><strong>⚠️ Atenção:</strong> Você pode editar os dados da avaria dentro de 12 horas após o registro.</p>
									<p><small>Tempo restante para edição: <span id="tempoRestanteEdicaoAvaria"></span></small></p>
								</div>
								
								<h3>📅 Dados da Viatura e Ocorrência</h3>
								<div class="form-row">
									<div class="form-group">
										<label for="editarAvariaData">Data da Verificação</label>
										<input type="date" id="editarAvariaData" required>
									</div>
									<div class="form-group">
										<label for="editarAvariaTipoViatura">Modelo/Viatura</label>
										<input type="text" id="editarAvariaTipoViatura" required placeholder="Ex: XR300, Parati, Fox, Amarok...">
									</div>
								</div>
								
								<div class="form-row">
									<div class="form-group">
										<label for="editarAvariaPlaca">Placa</label>
										<input type="text" id="editarAvariaPlaca" required placeholder="ABC-1234" class="placa-mask">
									</div>
									<div class="form-group">
										<label for="editarAvariaPatrimonio">Patrimônio</label>
										<input type="text" id="editarAvariaPatrimonio" required placeholder="Número do patrimônio">
									</div>
									<div class="form-group">
										<label for="editarAvariaKmAtual">KM Atual da Viatura</label>
										<input type="number" id="editarAvariaKmAtual" required min="0" step="1" placeholder="Quilometragem atual">
									</div>
								</div>

								<h3>🔍 Problemas Identificados</h3>
								<div class="form-row">
									<div class="form-group full-width">
										<div class="avaria-list" id="editarAvariaList">
											<!-- Problemas serão carregados dinamicamente -->
										</div>
										<button type="button" class="btn-secondary" onclick="frotaSystem.adicionarProblemaEdicao()">
											<span class="btn-icon">+</span>
											Adicionar Outro Problema
										</button>
									</div>
								</div>

								<div class="form-row">
									<div class="form-group full-width">
										<label for="editarAvariaObservacoes">Observações / Relato do Motorista</label>
										<textarea id="editarAvariaObservacoes" placeholder="Descreva com mais detalhes o que aconteceu, condições da via, etc..." rows="4"></textarea>
									</div>
								</div>

								<h3>👤 Dados do Relator</h3>
								<div class="form-row">
									<div class="form-group">
										<label for="editarAvariaAssinatura">Nome Completo</label>
										<input type="text" id="editarAvariaAssinatura" required placeholder="Seu nome completo" readonly>
									</div>
								</div>
								
								<div class="form-row">
									<div class="form-group">
										<label for="editarAvariaGrad">Graduação</label>
										<input type="text" id="editarAvariaGrad" readonly>
									</div>
									<div class="form-group">
										<label for="editarAvariaMatricula">Matrícula</label>
										<input type="text" id="editarAvariaMatricula" readonly>
									</div>
									<div class="form-group">
										<label for="editarAvariaNome">Nome de Guerra</label>
										<input type="text" id="editarAvariaNome" readonly>
									</div>
								</div>

								<div class="form-row">
									<div class="form-group">
										<label for="editarAvariaHora">Hora da Verificação (HH:MM)</label>
										<input type="text" id="editarAvariaHora" required 
											   pattern="[0-2][0-9]:[0-5][0-9]" 
											   placeholder="HH:MM" 
											   title="Formato: 00:00 a 23:59"
											   maxlength="5">
										<small class="hint-text">Formato: 00:00 a 23:59</small>
									</div>
								</div>
								
								<!-- Seção de Fotos Existentes -->
								<div id="fotosExistentesSection" style="display: none;">
									<h3>📸 Fotos Existentes</h3>
									<div id="fotosExistentesContainer" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 10px; margin-bottom: 15px;"></div>
									<p style="color: #666; font-size: 14px; margin-bottom: 15px;">
										<small>As fotos existentes serão mantidas. Você não pode alterar ou remover fotos após o envio.</small>
									</p>
								</div>
								
								<!-- Seção para Novas Fotos (Opcional) -->
								<div id="novasFotosSection" style="display: none;">
									<h3>📸 Adicionar Novas Fotos (Opcional)</h3>
									<div style="background: #f8f9fa; padding: 15px; border-radius: 8px; border: 2px dashed #ddd;">
										<input type="file" 
											   id="novasFotosAvaria" 
											   multiple 
											   accept="image/jpeg,image/png,image/gif,image/webp" 
											   style="display: block; margin: 0 auto 10px auto; padding: 10px; border: 1px solid #ddd; border-radius: 4px; background: white; width: 100%; max-width: 300px;">
										<div id="novasFotosCounter" style="text-align: center; color: #7f8c8d; font-size: 14px; margin-bottom: 10px;">
											0 novas fotos selecionadas
										</div>
										<div id="novasFotosPreview" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 10px;"></div>
										<p style="color: #666; font-size: 12px; text-align: center; margin-top: 10px;">
											<small>Você pode adicionar até 5 novas fotos (máximo 15MB cada)</small>
										</p>
									</div>
								</div>
							</div>
							
							<div id="editarAvariaError" style="display: none; background: #fee; color: #c00; padding: 10px; border-radius: 4px; margin-bottom: 10px;"></div>
							<div id="editarAvariaSuccess" style="display: none; background: #dfd; color: #080; padding: 10px; border-radius: 4px; margin-bottom: 10px;"></div>
							
							<div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
								<button type="submit" class="btn-primary">
									<span class="btn-icon">💾</span>
									Salvar Alterações
								</button>
								<button type="button" class="btn-secondary" onclick="frotaSystem.fecharModalEditarAvaria()">
									Cancelar
								</button>
							</div>
						</form>
					</div>
				</div>

				<!-- HISTÓRICO DE COMUNICAÇÕES -->
				<div class="form-section">
					<h2>📋 Histórico de Comunicações</h2>
					<div class="table-container">
						<table class="data-table">
							<thead>
								<tr>
									<th>Data</th>
									<th>Viatura</th>
									<th>Placa</th>
									<th>Problemas</th>
									<th>Status</th>
									<th>Ações</th>
								</tr>
							</thead>
							<tbody id="historicoAvarias">
								${this.gerarHistoricoAvariasUsuario(user, ultimaAvaria)}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		`;

		// Resto do código de configuração permanece igual...
		// Preencher data atual do sistema
		const hojeSistema = new Date();
		const ano = hojeSistema.getFullYear();
		const mes = String(hojeSistema.getMonth() + 1).padStart(2, '0');
		const dia = String(hojeSistema.getDate()).padStart(2, '0');
		const dataFormatadaSistema = `${ano}-${mes}-${dia}`;
		document.getElementById('avariaData').value = dataFormatadaSistema;

		// CORREÇÃO: Preencher dados do usuário CORRETAMENTE
		// Nome completo deve ser o nome completo, não o nome de guerra
		document.getElementById('avariaAssinatura').value = user?.nome || user?.nome_completo || '';
		document.getElementById('avariaGrad').value = user?.graduacao || '';
		document.getElementById('avariaMatricula').value = user?.matricula || '';
		document.getElementById('avariaNome').value = user?.nomeGuerra || '';

		// Configurar máscara de placa
		const placaInput = document.getElementById('avariaPlaca');
		if (placaInput) {
			placaInput.addEventListener('input', function(e) {
				let value = e.target.value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
				if (value.length > 3) {
					value = value.substring(0, 3) + '-' + value.substring(3);
				}
				e.target.value = value.substring(0, 8);
			});
		}

		// Configurar máscara para o campo de hora
		this.configurarMascaraHora('avariaHora');
		this.configurarMascaraHora('editarAvariaHora');

		// Configurar formulário principal
		document.getElementById('avariaForm').addEventListener('submit', (e) => {
			e.preventDefault();
			this.registrarAvariaComFotos();
		});

		// Configurar formulário de edição
		document.getElementById('formEditarAvaria').addEventListener('submit', (e) => {
			e.preventDefault();
			this.salvarEdicaoAvaria();
		});

		// Configurar o sistema de upload de fotos NOVAS (para nova comunicação)
		this.setupUploadFotos();
		
		// Configurar o sistema de upload de NOVAS fotos (para edição)
		this.setupUploadNovasFotos();

		// Iniciar contador de tempo restante se houver avaria para editar
		if (podeEditarAvaria) {
			this.iniciarContadorTempoRestanteAvaria(ultimaAvaria);
		}
	}

// FUNÇÃO: Obter última avaria do usuário
obterUltimaAvariaUsuario() {
    const user = auth.getCurrentUser();
    if (!user) return null;
    
    // Filtrar avarias do usuário e pegar a mais recente
    const avariasUsuario = this.avarias
        .filter(avaria => avaria.motorista_id === user.id)
        .sort((a, b) => {
            const dataA = new Date(a.created_at || a.timestamp || 0);
            const dataB = new Date(b.created_at || b.timestamp || 0);
            return dataB - dataA; // Mais recente primeiro
        });
    
    return avariasUsuario.length > 0 ? avariasUsuario[0] : null;
}

// FUNÇÃO: Verificar se pode editar avaria (dentro de 12 horas)
verificarPodeEditarAvaria(avaria) {
    if (!avaria || !avaria.created_at) {
        return false;
    }
    
    const agora = new Date();
    const criacao = new Date(avaria.created_at);
    const diferencaHoras = (agora - criacao) / (1000 * 60 * 60);
    
    // Permitir edição por 12 horas
    return diferencaHoras < 12;
}

// FUNÇÃO: Calcular tempo restante para edição
calcularTempoRestanteEdicaoAvaria(avaria) {
    if (!avaria || !avaria.created_at) {
        return 'Tempo esgotado';
    }
    
    const agora = new Date();
    const criacao = new Date(avaria.created_at);
    const diferencaMilissegundos = agora - criacao;
    const horasRestantes = 12 - (diferencaMilissegundos / (1000 * 60 * 60));
    
    if (horasRestantes <= 0) {
        return 'Tempo esgotado';
    }
    
    const horas = Math.floor(horasRestantes);
    const minutos = Math.floor((horasRestantes - horas) * 60);
    
    if (horas > 0) {
        return `${horas}h ${minutos}min`;
    } else {
        return `${minutos}min`;
    }
}

	// FUNÇÃO: Gerar alerta de edição
	gerarAlertaEdicaoAvaria(avaria) {
		const tempoRestante = this.calcularTempoRestanteEdicaoAvaria(avaria);
		
		return `
			<div class="alerta-edicao-avaria" style="
				background: linear-gradient(135deg, #e0f7fa, #b2ebf2);
				border: 2px solid #00bcd4;
				border-radius: 10px;
				padding: 1.5rem;
				margin-bottom: 1.5rem;
				box-shadow: 0 4px 6px rgba(0,0,0,0.07);
				position: relative;
				overflow: hidden;
			">
				<div style="position: absolute; top: 0; left: 0; right: 0; height: 4px; background: linear-gradient(90deg, #00bcd4, #0097a7);"></div>
				
				<div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
					<div style="display: flex; align-items: center; gap: 15px;">
						<div style="
							background: #00bcd4;
							color: white;
							width: 48px;
							height: 48px;
							border-radius: 50%;
							display: flex;
							align-items: center;
							justify-content: center;
							font-size: 24px;
							font-weight: bold;
						">
							✏️
						</div>
						<div>
							<h3 style="margin: 0; color: #006064; font-size: 18px;">
								EDITAR ÚLTIMA COMUNICAÇÃO
							</h3>
							<p style="margin: 5px 0 0 0; color: #006064; font-size: 14px;">
								Você pode editar sua última comunicação nas primeiras 12 horas
							</p>
						</div>
					</div>
					
					<button onclick="frotaSystem.abrirModalEditarAvaria('${avaria.id}')" 
							style="
								background: linear-gradient(135deg, #00bcd4, #0097a7);
								color: white;
								border: none;
								padding: 10px 20px;
								border-radius: 6px;
								font-weight: 600;
								cursor: pointer;
								display: flex;
								align-items: center;
								gap: 8px;
								font-size: 14px;
								transition: all 0.2s;
								white-space: nowrap;
							"
							onmouseover="this.style.background='linear-gradient(135deg, #0097a7, #00838f)'"
							onmouseout="this.style.background='linear-gradient(135deg, #00bcd4, #0097a7)'">
						<span style="font-size: 16px;">✏️</span>
						EDITAR ÚLTIMA COMUNICAÇÃO
					</button>
				</div>
				
				<div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid rgba(0, 188, 212, 0.3);">
					<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
						<div class="info-item" style="background: rgba(255, 255, 255, 0.7); padding: 10px; border-radius: 6px;">
							<div style="font-size: 12px; color: #006064; font-weight: 600; margin-bottom: 4px;">
								🚗 VIATURA
							</div>
							<div style="font-size: 16px; color: #333; font-weight: bold;">
								${avaria.patrimonio} - ${avaria.placa}
							</div>
						</div>
						
						<div class="info-item" style="background: rgba(255, 255, 255, 0.7); padding: 10px; border-radius: 6px;">
							<div style="font-size: 12px; color: #006064; font-weight: 600; margin-bottom: 4px;">
								📅 DATA/HORA
							</div>
							<div style="font-size: 16px; color: #333; font-weight: bold;">
								${this.formatarDataDoBanco(avaria.data_verificacao)} às ${avaria.hora_verificacao || 'N/E'}
							</div>
						</div>
						
						<div class="info-item" style="background: rgba(255, 255, 255, 0.7); padding: 10px; border-radius: 6px;">
							<div style="font-size: 12px; color: #006064; font-weight: 600; margin-bottom: 4px;">
								🔍 PROBLEMAS
							</div>
							<div style="font-size: 16px; color: #333; font-weight: bold;">
								${this.contarProblemasAvaria(avaria)} problema(s)
							</div>
						</div>
						
						<div class="info-item" style="background: rgba(255, 255, 255, 0.7); padding: 10px; border-radius: 6px;">
							<div style="font-size: 12px; color: #006064; font-weight: 600; margin-bottom: 4px;">
								⏳ TEMPO RESTANTE
							</div>
							<div style="font-size: 16px; color: #333; font-weight: bold;" id="tempoRestanteEdicaoAvaria">
								${tempoRestante}
							</div>
						</div>
					</div>
				</div>
				
				<div style="margin-top: 1rem; font-size: 12px; color: #006064; text-align: center; opacity: 0.8;">
					<span style="display: inline-flex; align-items: center; gap: 5px;">
						<span>ℹ️</span>
						Você tem 12 horas para editar a comunicação após o registro
					</span>
				</div>
			</div>
		`;
	}

	// FUNÇÃO: Contar problemas da avaria
	contarProblemasAvaria(avaria) {
		try {
			const problemas = typeof avaria.problemas === 'string' ? 
				JSON.parse(avaria.problemas) : avaria.problemas || [];
			return problemas.length;
		} catch (e) {
			return 0;
		}
	}

	// FUNÇÃO: Iniciar contador de tempo restante
	iniciarContadorTempoRestanteAvaria(avaria) {
		if (!avaria) return;
		
		const atualizarContador = () => {
			const tempoRestanteElement = document.getElementById('tempoRestanteEdicaoAvaria');
			if (tempoRestanteElement) {
				const tempo = this.calcularTempoRestanteEdicaoAvaria(avaria);
				tempoRestanteElement.textContent = tempo;
				
				// Se o tempo acabou, recarregar a página para remover o botão de edição
				if (tempo === 'Tempo esgotado') {
					setTimeout(() => {
						this.loadAvariaPage(document.getElementById('contentArea'));
					}, 5000);
				}
			}
		};
		
		// Atualizar imediatamente
		atualizarContador();
		
		// Atualizar a cada minuto
		this.intervaloContadorAvaria = setInterval(atualizarContador, 60000);
	}

	// FUNÇÃO: Gerar histórico de avarias do usuário com botão de edição
// FUNÇÃO CORRIGIDA: Gerar histórico de avarias do usuário com botão de edição
gerarHistoricoAvariasUsuario(user, ultimaAvaria = null) {
    if (!user) return '';
    
    const avariasUsuario = this.avarias
        .filter(avaria => avaria.motorista_id === user.id)
        .sort((a, b) => {
            const dataA = new Date(a.data_verificacao || a.created_at || 0);
            const dataB = new Date(b.data_verificacao || b.created_at || 0);
            return dataB - dataA; // Mais recente primeiro
        })
        .slice(0, 10); // Últimas 10 avarias
    
    if (avariasUsuario.length === 0) {
        return `
            <tr>
                <td colspan="6" style="text-align: center; padding: 2rem;">
                    <div style="color: #6c757d;">
                        <span style="font-size: 3rem;">⚠️</span>
                        <p>Nenhuma comunicação registrada</p>
                        <small>As comunicações aparecerão aqui</small>
                    </div>
                </td>
            </tr>
        `;
    }
    
    return avariasUsuario.map(avaria => {
        // Converter problemas para texto
        const problemasArray = typeof avaria.problemas === 'string' ? 
            JSON.parse(avaria.problemas) : avaria.problemas || [];
        const primeiroProblema = problemasArray.length > 0 ? problemasArray[0] : 'Nenhum problema';
        const problemaText = primeiroProblema.length > 30 ? 
            primeiroProblema.substring(0, 27) + '...' : primeiroProblema;
        
        // Verificar se é a última avaria e se pode editar
        const isUltima = ultimaAvaria && ultimaAvaria.id === avaria.id;
        const podeEditar = isUltima && this.verificarPodeEditarAvaria(avaria);
        
        // CORREÇÃO: Ordem correta das colunas
        return `
            <tr ${isUltima ? 'style="background-color: #f0f8ff;"' : ''}>
                <td>${this.formatarDataDoBanco(avaria.data_verificacao)}</td>
                <td>${avaria.tipo_viatura || 'N/E'}</td> <!-- VIATURA/MODELO -->
                <td><strong>${avaria.placa || 'N/E'}</strong></td> <!-- PLACA -->
                <td title="${primeiroProblema}">${problemaText}</td> <!-- PROBLEMAS -->
                <td>
                    <span class="status-badge ${this.getStatusClassAvaria(avaria.status)}">
                        ${this.formatarStatusAvaria(avaria.status)}
                    </span>
                </td>
                <td>
                    ${podeEditar ? `
                        <button class="btn-action btn-edit" 
                                onclick="frotaSystem.abrirModalEditarAvaria('${avaria.id}')" 
                                title="Editar comunicação (12h)">
                            ✏️
                        </button>
                    ` : '-'}
                </td>
            </tr>
        `;
    }).join('');
}

// FUNÇÃO CORRIGIDA: Abrir modal para editar avaria
async abrirModalEditarAvaria(avariaId) {
    const avaria = this.avarias.find(a => a.id === avariaId);
    if (!avaria) {
        alert('Comunicação de avaria não encontrada!');
        return;
    }

    // Verificar se ainda pode editar (dentro de 12 horas)
    if (!this.verificarPodeEditarAvaria(avaria)) {
        alert('O prazo de 12 horas para editar esta comunicação já expirou.');
        return;
    }

    // Buscar dados completos do usuário atual
    const user = auth.getCurrentUser();

    // Converter problemas de JSON para array
    const problemasArray = typeof avaria.problemas === 'string' ? 
        JSON.parse(avaria.problemas) : avaria.problemas || [];

    // Preencher dados no modal CORRETAMENTE
    document.getElementById('editarAvariaId').value = avariaId;
    document.getElementById('editarAvariaData').value = avaria.data_verificacao;
    document.getElementById('editarAvariaTipoViatura').value = avaria.tipo_viatura || '';
    document.getElementById('editarAvariaPlaca').value = avaria.placa || '';
    document.getElementById('editarAvariaPatrimonio').value = avaria.patrimonio || '';
    document.getElementById('editarAvariaKmAtual').value = avaria.km_atual || '';
    document.getElementById('editarAvariaObservacoes').value = avaria.observacoes || '';
    
    // CORREÇÃO: Preencher com dados do usuário atual, não da avaria antiga
    // Nome completo deve vir do usuário logado
    document.getElementById('editarAvariaAssinatura').value = user?.nome || user?.nome_completo || '';
    document.getElementById('editarAvariaGrad').value = user?.graduacao || '';
    document.getElementById('editarAvariaMatricula').value = user?.matricula || '';
    document.getElementById('editarAvariaNome').value = user?.nomeGuerra || '';
    
    // Hora da verificação mantém o valor original da avaria
    document.getElementById('editarAvariaHora').value = avaria.hora_verificacao || '';

    // Carregar problemas
    const problemasContainer = document.getElementById('editarAvariaList');
    problemasContainer.innerHTML = '';
    
    if (problemasArray.length > 0) {
        problemasArray.forEach((problema, index) => {
            this.adicionarProblemaEdicao(problema);
        });
    } else {
        this.adicionarProblemaEdicao();
    }

    // Carregar fotos existentes
    await this.carregarFotosExistentes(avaria);

    // Atualizar tempo restante no modal
    document.getElementById('tempoRestanteEdicaoAvaria').textContent = 
        this.calcularTempoRestanteEdicaoAvaria(avaria);

    // Mostrar modal
    document.getElementById('modalEditarAvaria').style.display = 'flex';
    
    // Aplicar máscara de placa no campo de edição também
    const placaInputEditar = document.getElementById('editarAvariaPlaca');
    if (placaInputEditar) {
        placaInputEditar.addEventListener('input', function(e) {
            let value = e.target.value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
            if (value.length > 3) {
                value = value.substring(0, 3) + '-' + value.substring(3);
            }
            e.target.value = value.substring(0, 8);
        });
    }
}

// FUNÇÃO: Adicionar problema na edição
adicionarProblemaEdicao(problemaTexto = '') {
    const container = document.getElementById('editarAvariaList');
    const newItem = document.createElement('div');
    newItem.className = 'avaria-item';
    newItem.innerHTML = `
        <input type="text" class="avaria-descricao" 
               value="${problemaTexto}" 
               placeholder="Descreva o problema..." 
               required>
        <button type="button" class="btn-remove-avaria" 
                onclick="this.parentElement.remove()">
            ✕
        </button>
    `;
    container.appendChild(newItem);
}

// FUNÇÃO: Carregar fotos existentes
async carregarFotosExistentes(avaria) {
    const fotosContainer = document.getElementById('fotosExistentesContainer');
    const fotosSection = document.getElementById('fotosExistentesSection');
    const novasFotosSection = document.getElementById('novasFotosSection');
    
    // Limpar container
    fotosContainer.innerHTML = '';
    
    try {
        // Obter fotos da avaria
        let fotos = [];
        if (avaria.fotos) {
            if (typeof avaria.fotos === 'string') {
                fotos = JSON.parse(avaria.fotos);
            } else if (Array.isArray(avaria.fotos)) {
                fotos = avaria.fotos;
            }
        }
        
        if (fotos.length > 0) {
            // Mostrar seção de fotos existentes
            fotosSection.style.display = 'block';
            novasFotosSection.style.display = 'block';
            
            // Adicionar fotos ao container
            fotos.forEach((foto, index) => {
                const fotoUrl = `./api/view_foto.php?foto=${encodeURIComponent(foto)}`;
                const fotoDiv = document.createElement('div');
                fotoDiv.style.cssText = `
                    border: 1px solid #ddd;
                    border-radius: 4px;
                    overflow: hidden;
                    position: relative;
                `;
                
                fotoDiv.innerHTML = `
                    <img src="${fotoUrl}" 
                         alt="Foto ${index + 1}" 
                         style="width: 100%; height: 80px; object-fit: cover;"
                         onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjgwIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiNmMGYwZjAiLz48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEwIiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+Zm90byAke2luZGV4ICsgMX08L3RleHQ+PC9zdmc+';">
                    <div style="padding: 5px; text-align: center; font-size: 11px; background: white; border-top: 1px solid #ddd;">
                        Foto ${index + 1}
                    </div>
                `;
                
                fotosContainer.appendChild(fotoDiv);
            });
            
        } else {
            // Esconder seção de fotos existentes
            fotosSection.style.display = 'none';
            novasFotosSection.style.display = 'block';
        }
        
    } catch (error) {
        console.error('Erro ao carregar fotos existentes:', error);
        fotosSection.style.display = 'none';
        novasFotosSection.style.display = 'block';
    }
}

	// FUNÇÃO: Configurar upload de novas fotos
	setupUploadNovasFotos() {
		const fileInput = document.getElementById('novasFotosAvaria');
		const previewContainer = document.getElementById('novasFotosPreview');
		const fileCounter = document.getElementById('novasFotosCounter');
		
		if (!fileInput || !previewContainer) return;
		
		// Array para armazenar as novas fotos
		this.novasFotosAvaria = [];
		
		// Evento quando arquivos são selecionados
		fileInput.addEventListener('change', (e) => {
			const files = Array.from(e.target.files);
			
			console.log('🔍 Novas fotos selecionadas para edição:', files);
			
			// Limitar a 5 fotos
			if (files.length > 5) {
				alert('Máximo de 5 novas fotos permitidas!');
				fileInput.value = '';
				return;
			}
			
			// Limpar preview anterior
			previewContainer.innerHTML = '';
			this.novasFotosAvaria = [];
			
			// Processar cada arquivo
			files.forEach((file, index) => {
				// Validar tamanho (15MB = 15728640 bytes)
				if (file.size > 15728640) {
					alert(`A foto "${file.name}" excede o limite de 15MB!`);
					return;
				}
				
				// Validar tipo
				const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
				if (!validTypes.includes(file.type)) {
					alert(`O arquivo "${file.name}" não é uma imagem válida!`);
					return;
				}
				
				// Adicionar ao array
				this.novasFotosAvaria.push(file);
				
				// Criar preview
				const reader = new FileReader();
				reader.onload = (e) => {
					const previewDiv = document.createElement('div');
					previewDiv.style.cssText = `
						position: relative;
						border: 1px solid #ddd;
						border-radius: 4px;
						overflow: hidden;
					`;
					
					previewDiv.innerHTML = `
						<img src="${e.target.result}" 
							 style="width: 100%; height: 80px; object-fit: cover;"
							 alt="Nova foto ${index + 1}">
						<button type="button" 
								onclick="frotaSystem.removerNovaFoto(${index})"
								style="position: absolute; top: 3px; right: 3px; background: #ff4444; color: white; border: none; width: 18px; height: 18px; border-radius: 50%; font-size: 10px; cursor: pointer; padding: 0;">
							×
						</button>
						<div style="padding: 3px; font-size: 10px; text-align: center; background: #f8f9fa;">
							${file.name.length > 12 ? file.name.substring(0, 9) + '...' : file.name}
						</div>
					`;
					
					previewContainer.appendChild(previewDiv);
				};
				reader.readAsDataURL(file);
			});
			
			// Atualizar contador
			if (fileCounter) {
				fileCounter.textContent = `${this.novasFotosAvaria.length} nova(s) foto(s) selecionada(s)`;
			}
		});
	}

	// FUNÇÃO: Remover nova foto
	removerNovaFoto(index) {
		this.novasFotosAvaria.splice(index, 1);
		
		const previewContainer = document.getElementById('novasFotosPreview');
		const fileCounter = document.getElementById('novasFotosCounter');
		const fileInput = document.getElementById('novasFotosAvaria');
		
		if (previewContainer) previewContainer.innerHTML = '';
		
		// Reconstruir preview com as fotos restantes
		this.novasFotosAvaria.forEach((file, newIndex) => {
			const reader = new FileReader();
			reader.onload = (e) => {
				const previewDiv = document.createElement('div');
				previewDiv.style.cssText = `
					position: relative;
					border: 1px solid #ddd;
					border-radius: 4px;
					overflow: hidden;
				`;
				
				previewDiv.innerHTML = `
					<img src="${e.target.result}" 
						 style="width: 100%; height: 80px; object-fit: cover;"
						 alt="Nova foto ${newIndex + 1}">
					<button type="button" 
							onclick="frotaSystem.removerNovaFoto(${newIndex})"
							style="position: absolute; top: 3px; right: 3px; background: #ff4444; color: white; border: none; width: 18px; height: 18px; border-radius: 50%; font-size: 10px; cursor: pointer; padding: 0;">
						×
					</button>
					<div style="padding: 3px; font-size: 10px; text-align: center; background: #f8f9fa;">
						${file.name.length > 12 ? file.name.substring(0, 9) + '...' : file.name}
					</div>
				`;
				
				previewContainer.appendChild(previewDiv);
			};
			reader.readAsDataURL(file);
		});
		
		// Atualizar contador
		if (fileCounter) {
			fileCounter.textContent = `${this.novasFotosAvaria.length} nova(s) foto(s) selecionada(s)`;
		}
		
		// Resetar input de arquivo
		if (fileInput) fileInput.value = '';
	}

	// FUNÇÃO: Fechar modal de edição
	fecharModalEditarAvaria() {
		document.getElementById('modalEditarAvaria').style.display = 'none';
		// Limpar arrays temporários
		this.novasFotosAvaria = [];
	}

	// FUNÇÃO: Salvar edição da avaria
	async salvarEdicaoAvaria() {
		const avariaId = document.getElementById('editarAvariaId').value;
		const avaria = this.avarias.find(a => a.id === avariaId);
		
		if (!avaria) {
			alert('Comunicação de avaria não encontrada!');
			return;
		}

		// Verificar se ainda pode editar (dentro de 12 horas)
		if (!this.verificarPodeEditarAvaria(avaria)) {
			alert('O prazo de 12 horas para editar esta comunicação já expirou.');
			this.fecharModalEditarAvaria();
			this.loadAvariaPage(document.getElementById('contentArea'));
			return;
		}

		// Obter problemas do formulário
		const problemas = Array.from(document.querySelectorAll('#editarAvariaList .avaria-descricao'))
			.map(input => input.value)
			.filter(valor => valor.trim() !== '');

		if (problemas.length === 0) {
			document.getElementById('editarAvariaError').textContent = 'Adicione pelo menos um problema.';
			document.getElementById('editarAvariaError').style.display = 'block';
			return;
		}

		// Desabilitar botão de envio
		const submitBtn = document.querySelector('#formEditarAvaria .btn-primary');
		const originalText = submitBtn.innerHTML;
		submitBtn.disabled = true;
		submitBtn.innerHTML = '<span class="btn-icon">⏳</span> Salvando...';

		try {
			// Preparar dados para atualização
			const dadosAtualizados = {
				data_verificacao: document.getElementById('editarAvariaData').value,
				tipo_viatura: document.getElementById('editarAvariaTipoViatura').value,
				placa: document.getElementById('editarAvariaPlaca').value,
				patrimonio: document.getElementById('editarAvariaPatrimonio').value,
				km_atual: document.getElementById('editarAvariaKmAtual').value,
				problemas: JSON.stringify(problemas),
				observacoes: document.getElementById('editarAvariaObservacoes').value,
				hora_verificacao: document.getElementById('editarAvariaHora').value
			};

			// 1. Primeiro, atualizar os dados da avaria no banco
			const result = await DataService.updateAvaria(avariaId, dadosAtualizados);
			
			if (!result.success) {
				throw new Error(result.message || 'Erro ao atualizar comunicação');
			}

			let novasFotosEnviadas = [];
			
			// 2. Se houver novas fotos, fazer upload
			if (this.novasFotosAvaria && this.novasFotosAvaria.length > 0) {
				console.log(`🔍 Enviando ${this.novasFotosAvaria.length} nova(s) foto(s)...`);
				
				// Obter fotos existentes
				let fotosExistentes = [];
				try {
					if (avaria.fotos) {
						if (typeof avaria.fotos === 'string') {
							fotosExistentes = JSON.parse(avaria.fotos);
						} else if (Array.isArray(avaria.fotos)) {
							fotosExistentes = avaria.fotos;
						}
					}
				} catch (e) {
					console.error('Erro ao obter fotos existentes:', e);
				}
				
				// Enviar cada nova foto
				for (let i = 0; i < this.novasFotosAvaria.length; i++) {
					const file = this.novasFotosAvaria[i];
					
					try {
						const formData = new FormData();
						formData.append('avaria_id', avariaId);
						formData.append('foto', file);
						formData.append('indice', (fotosExistentes.length + i).toString());
						
						const uploadResult = await this.enviarFotoParaServidor(formData);
						
						if (uploadResult.success) {
							novasFotosEnviadas.push(uploadResult.fileName);
							console.log(`✅ Nova foto ${i + 1} enviada: ${uploadResult.fileName}`);
						}
						
						// Pequena pausa entre uploads
						await new Promise(resolve => setTimeout(resolve, 300));
						
					} catch (error) {
						console.error(`❌ Erro ao enviar nova foto ${file.name}:`, error);
					}
				}
				
				// Atualizar lista de fotos no banco se novas fotos foram enviadas
				if (novasFotosEnviadas.length > 0) {
					const todasFotos = [...fotosExistentes, ...novasFotosEnviadas];
					
					await DataService.updateAvaria(avariaId, {
						fotos: JSON.stringify(todasFotos)
					});
				}
			}

			// 3. Atualizar localmente
			const avariaIndex = this.avarias.findIndex(a => a.id === avariaId);
			if (avariaIndex !== -1) {
				this.avarias[avariaIndex] = {
					...this.avarias[avariaIndex],
					...dadosAtualizados,
					// Atualizar fotos se novas foram adicionadas
					...(novasFotosEnviadas.length > 0 ? {
						fotos: JSON.stringify([...(avaria.fotos ? JSON.parse(avaria.fotos) : []), ...novasFotosEnviadas])
					} : {})
				};
			}

			// 4. Mostrar mensagem de sucesso
			let mensagemSucesso = '✅ Comunicação de avaria atualizada com sucesso!';
			if (novasFotosEnviadas.length > 0) {
				mensagemSucesso += `\n📸 ${novasFotosEnviadas.length} nova(s) foto(s) adicionada(s).`;
			}
			
			alert(mensagemSucesso);
			
			// 5. Fechar modal e recarregar a página
			this.fecharModalEditarAvaria();
			this.loadAvariaPage(document.getElementById('contentArea'));
			
		} catch (error) {
			console.error('❌ Erro ao atualizar avaria:', error);
			
			document.getElementById('editarAvariaError').textContent = 
				'Erro ao atualizar comunicação: ' + error.message;
			document.getElementById('editarAvariaError').style.display = 'block';
			
			// Reabilitar botão
			submitBtn.disabled = false;
			submitBtn.innerHTML = originalText;
		}
	}
	// NOVA FUNÇÃO: Configurar máscara para campo de hora (HH:MM)
	configurarMascaraHora(elementId) {
		const horaInput = document.getElementById(elementId);
		if (!horaInput) return;

		// Adicionar evento para formatar automaticamente
		horaInput.addEventListener('input', function(e) {
			let value = e.target.value.replace(/\D/g, ''); // Remove não dígitos
			
			// Limitar a 4 dígitos (HHMM)
			if (value.length > 4) {
				value = value.substring(0, 4);
			}
			
			// Formatar como HH:MM
			if (value.length >= 3) {
				value = value.substring(0, 2) + ':' + value.substring(2, 4);
			} else if (value.length >= 1) {
				// Validação para horas (0-23)
				const horas = parseInt(value.substring(0, 2));
				if (horas > 23) {
					value = '23';
				}
			}
			
			e.target.value = value;
		});

		// Adicionar evento para validação ao perder o foco
		horaInput.addEventListener('blur', function(e) {
			let value = e.target.value.trim();
			
			// Se estiver vazio, não fazer nada
			if (!value) return;
			
			// Validar formato HH:MM
			const regex = /^([0-1][0-9]|2[0-3]):([0-5][0-9])$/;
			if (!regex.test(value)) {
				// Se não estiver no formato correto, tentar corrigir
				const numeros = value.replace(/\D/g, '');
				if (numeros.length >= 4) {
					const horas = numeros.substring(0, 2);
					const minutos = numeros.substring(2, 4);
					
					// Validar horas (0-23)
					const horasNum = parseInt(horas);
					if (horasNum > 23) {
						e.target.value = '23:59';
					} else {
						e.target.value = `${horas.padStart(2, '0')}:${minutos.padStart(2, '0')}`;
					}
				} else {
					// Formato inválido, limpar
					e.target.value = '';
					alert('Por favor, insira a hora no formato HH:MM (ex: 08:30, 14:45, 22:00)');
				}
			}
		});

		// Adicionar dica visual
		const parent = horaInput.parentElement;
		if (parent && !parent.querySelector('.hint-text')) {
			const hint = document.createElement('small');
			hint.className = 'hint-text';
			hint.textContent = 'Formato: 00:00 a 23:59';
			hint.style.cssText = 'display: block; color: #666; font-size: 0.8em; margin-top: 2px;';
			parent.appendChild(hint);
		}
	}

	// NOVA FUNÇÃO: Validar formato de hora
	validarHora(horaString) {
		if (!horaString || horaString.trim() === '') {
			return { valido: false, mensagem: 'Hora é obrigatória' };
		}
		
		const regex = /^([0-1][0-9]|2[0-3]):([0-5][0-9])$/;
		if (!regex.test(horaString)) {
			return { 
				valido: false, 
				mensagem: 'Formato de hora inválido. Use HH:MM (ex: 08:30, 14:45, 22:00)' 
			};
		}
		
		return { valido: true, mensagem: '' };
	}



	// FUNÇÃO: Configurar sistema de upload de fotos PARA NOVAS COMUNICAÇÕES
	setupUploadFotos() {
		const fileInput = document.getElementById('fotosAvaria');
		const previewContainer = document.getElementById('previewContainer');
		const fileCounter = document.getElementById('fileCounter');
		
		// Verificar se os elementos existem (podem não existir se o modal não foi aberto)
		if (!fileInput || !previewContainer || !fileCounter) {
			console.log('Elementos de upload de fotos não encontrados (pode ser normal)');
			return;
		}
		
		// Array para armazenar as fotos
		this.fotosSelecionadas = [];
		
		// Evento quando arquivos são selecionados
		fileInput.addEventListener('change', (e) => {
			const files = Array.from(e.target.files);
			
			console.log('🔍 Arquivos selecionados para nova comunicação:', files);
			
			// Limitar a 5 fotos
			if (files.length > 5) {
				alert('Máximo de 5 fotos permitidas!');
				fileInput.value = '';
				return;
			}
			
			// Limpar preview anterior
			previewContainer.innerHTML = '';
			this.fotosSelecionadas = [];
			
			// Processar cada arquivo
			files.forEach((file, index) => {
				// Validar tamanho (15MB = 15728640 bytes)
				if (file.size > 15728640) {
					alert(`A foto "${file.name}" excede o limite de 15MB!`);
					return;
				}
				
				// Validar tipo
				const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
				if (!validTypes.includes(file.type)) {
					alert(`O arquivo "${file.name}" não é uma imagem válida!`);
					return;
				}
				
				// Adicionar ao array
				this.fotosSelecionadas.push(file);
				
				// DEBUG
				console.log(`Foto ${index} adicionada para nova comunicação:`, {
					name: file.name,
					size: file.size,
					type: file.type
				});
				
				// Criar preview
				const reader = new FileReader();
				reader.onload = (e) => {
					const previewDiv = document.createElement('div');
					previewDiv.style.position = 'relative';
					previewDiv.style.border = '1px solid #ddd';
					previewDiv.style.borderRadius = '4px';
					previewDiv.style.overflow = 'hidden';
					
					previewDiv.innerHTML = `
						<img src="${e.target.result}" 
							 style="width: 100%; height: 100px; object-fit: cover;"
							 alt="Preview ${index + 1}">
						<button type="button" 
								onclick="frotaSystem.removerFoto(${index})"
								style="position: absolute; top: 5px; right: 5px; background: #ff4444; color: white; border: none; width: 20px; height: 20px; border-radius: 50%; font-size: 12px; cursor: pointer;">
							×
						</button>
						<div style="padding: 5px; font-size: 11px; text-align: center; background: #f8f9fa;">
							${file.name.length > 15 ? file.name.substring(0, 12) + '...' : file.name}
							<br><small>${(file.size / 1024).toFixed(1)} KB</small>
						</div>
					`;
					
					previewContainer.appendChild(previewDiv);
				};
				reader.readAsDataURL(file);
			});
			
			// Atualizar contador
			fileCounter.textContent = `${this.fotosSelecionadas.length} ${this.fotosSelecionadas.length === 1 ? 'foto' : 'fotos'} selecionada(s)`;
			
			console.log('Total de fotos selecionadas para nova comunicação:', this.fotosSelecionadas.length);
		});
	}

	// FUNÇÃO PARA REMOVER FOTO (para novas comunicações)
	removerFoto(index) {
		// Verificar se é para nova comunicação ou edição
		if (this.fotosSelecionadas && index < this.fotosSelecionadas.length) {
			// Remover foto de nova comunicação
			this.fotosSelecionadas.splice(index, 1);
			
			// Atualizar preview
			const previewContainer = document.getElementById('previewContainer');
			const fileCounter = document.getElementById('fileCounter');
			const fileInput = document.getElementById('fotosAvaria');
			
			if (previewContainer) previewContainer.innerHTML = '';
			
			// Reconstruir preview com as fotos restantes
			this.fotosSelecionadas.forEach((file, newIndex) => {
				const reader = new FileReader();
				reader.onload = (e) => {
					const previewDiv = document.createElement('div');
					previewDiv.style.position = 'relative';
					previewDiv.style.border = '1px solid #ddd';
					previewDiv.style.borderRadius = '4px';
					previewDiv.style.overflow = 'hidden';
					
					previewDiv.innerHTML = `
						<img src="${e.target.result}" 
							 style="width: 100%; height: 100px; object-fit: cover;"
							 alt="Preview ${newIndex + 1}">
						<button type="button" 
								onclick="frotaSystem.removerFoto(${newIndex})"
								style="position: absolute; top: 5px; right: 5px; background: #ff4444; color: white; border: none; width: 20px; height: 20px; border-radius: 50%; font-size: 12px; cursor: pointer;">
							×
						</button>
						<div style="padding: 5px; font-size: 11px; text-align: center; background: #f8f9fa;">
							${file.name.length > 15 ? file.name.substring(0, 12) + '...' : file.name}
						</div>
					`;
					
					previewContainer.appendChild(previewDiv);
				};
				reader.readAsDataURL(file);
			});
			
			// Atualizar contador
			if (fileCounter) {
				fileCounter.textContent = `${this.fotosSelecionadas.length} ${this.fotosSelecionadas.length === 1 ? 'foto' : 'fotos'} selecionada(s)`;
			}
			
			// Resetar input de arquivo
			if (fileInput) fileInput.value = '';
		}
	}

	// FUNÇÃO: Adicionar campo de problema no formulário principal
	adicionarAvaria() {
		const container = document.querySelector('.avaria-list');
		if (!container) {
			console.error('Container de problemas não encontrado');
			return;
		}
		
		const newItem = document.createElement('div');
		newItem.className = 'avaria-item';
		newItem.innerHTML = `
			<input type="text" class="avaria-descricao" placeholder="Descreva o problema..." required>
			<button type="button" class="btn-remove-avaria" onclick="frotaSystem.removerAvaria(this)">✕</button>
		`;
		container.appendChild(newItem);
	}

	// FUNÇÃO: Remover campo de problema no formulário principal
	removerAvaria(button) {
		const items = document.querySelectorAll('.avaria-item');
		if (items.length > 1) {
			button.parentElement.remove();
		} else {
			alert('É necessário pelo menos um problema!');
		}
	}

    removerAvaria(button) {
        const items = document.querySelectorAll('.avaria-item');
        if (items.length > 1) {
            button.parentElement.remove();
        }
    }

	// FUNÇÃO COMPLETA CORRIGIDA: Registrar avaria com fotos (COM CAMINHO CORRETO)
	async registrarAvariaComFotos() {
		const user = auth.getCurrentUser();
		const submitBtn = document.querySelector('#avariaForm .btn-primary');
		const avariaError = document.getElementById('avariaError');
		const avariaSuccess = document.getElementById('avariaSuccess');

		// Validar problemas
		const problemas = Array.from(document.querySelectorAll('.avaria-descricao'))
			.map(input => input.value)
			.filter(valor => valor.trim() !== '');

		if (problemas.length === 0) {
			avariaError.textContent = 'Adicione pelo menos um problema.';
			avariaError.style.display = 'block';
			return;
		}

		// Desabilitar botão de envio
		const originalText = submitBtn.innerHTML;
		submitBtn.disabled = true;
		submitBtn.innerHTML = '<span class="btn-icon">⏳</span> Enviando...';

		try {
			// Preparar dados da avaria
			const observacoes = document.getElementById('avariaObservacoes').value.trim();
			
			const avaria = {
				motorista_id: user.id,
				data_verificacao: document.getElementById('avariaData').value,
				tipo_viatura: document.getElementById('avariaTipoViatura').value,
				placa: document.getElementById('avariaPlaca').value,
				km_atual: document.getElementById('avariaKmAtual').value,
				patrimonio: document.getElementById('avariaPatrimonio').value,
				problemas: JSON.stringify(problemas),
				observacoes: observacoes,
				assinatura: document.getElementById('avariaAssinatura').value,
				status: 'PENDENTE'
			};

			console.log('🔍 [registrarAvariaComFotos] Dados da avaria:', avaria);
			console.log('🔍 Número de fotos selecionadas:', this.fotosSelecionadas?.length || 0);

			// 1. Primeiro, salvar a avaria no banco de dados
			const result = await DataService.createAvaria(avaria);
			
			console.log('🔍 [registrarAvariaComFotos] Resultado do createAvaria:', result);
			
			if (!result.success) {
				throw new Error(result.message || 'Erro ao registrar avaria');
			}

			const avariaId = result.id;
			let fotosEnviadas = [];

			// 2. Se houver fotos, fazer upload
			if (this.fotosSelecionadas && this.fotosSelecionadas.length > 0) {
				console.log(`🔍 Iniciando upload de ${this.fotosSelecionadas.length} foto(s)...`);
				
				// Mostrar barra de progresso
				const progressDiv = document.createElement('div');
				progressDiv.style.cssText = 'background: #e8f4ff; padding: 15px; border-radius: 4px; margin: 10px 0;';
				progressDiv.innerHTML = `
					<div style="display: flex; align-items: center; gap: 10px; margin-bottom: 5px;">
						<span style="font-size: 14px; color: #2c3e50; font-weight: 500;">
							📤 Enviando fotos...
						</span>
					</div>
					<div style="display: flex; align-items: center; gap: 10px;">
						<div style="flex-grow: 1; height: 10px; background: #ddd; border-radius: 5px; overflow: hidden;">
							<div id="uploadProgress" style="width: 0%; height: 100%; background: #1e3c72; transition: width 0.3s;"></div>
						</div>
						<span id="progressText" style="font-size: 12px; color: #666; min-width: 40px;">0/${this.fotosSelecionadas.length}</span>
					</div>
					<div id="uploadStatus" style="font-size: 12px; color: #666; margin-top: 5px;"></div>
				`;
				avariaError.parentNode.insertBefore(progressDiv, avariaError.nextSibling);
				
				// Iniciar upload de cada foto
				for (let i = 0; i < this.fotosSelecionadas.length; i++) {
					const file = this.fotosSelecionadas[i];
					
					try {
						console.log(`🔍 [${i + 1}/${this.fotosSelecionadas.length}] Enviando:`, file.name);
						
						// Atualizar status
						const uploadStatus = document.getElementById('uploadStatus');
						if (uploadStatus) {
							uploadStatus.textContent = `Enviando: ${file.name}...`;
						}
						
						// Criar FormData CORRETO
						const formData = new FormData();
						formData.append('avaria_id', avariaId);
						formData.append('foto', file);
						formData.append('indice', i.toString());
						
						// Enviar foto
						const uploadResult = await this.enviarFotoParaServidor(formData);
						
						console.log(`🔍 Resultado upload ${i + 1}:`, uploadResult);
						
						if (uploadResult.success) {
							fotosEnviadas.push({
								nome_arquivo: uploadResult.fileName,
								nome_original: file.name,
								tamanho: file.size,
								tipo: file.type
							});
							console.log(`✅ Foto ${i + 1} enviada com sucesso: ${uploadResult.fileName}`);
						} else {
							console.warn(`⚠️ Erro na foto ${file.name}:`, uploadResult.message);
						}
						
						// Atualizar progresso
						const progress = document.getElementById('uploadProgress');
						const progressText = document.getElementById('progressText');
						const porcentagem = Math.round(((i + 1) / this.fotosSelecionadas.length) * 100);
						
						if (progress) progress.style.width = `${porcentagem}%`;
						if (progressText) progressText.textContent = `${i + 1}/${this.fotosSelecionadas.length}`;
						
						// Pequena pausa entre uploads
						await new Promise(resolve => setTimeout(resolve, 300));
						
					} catch (error) {
						console.error(`❌ Erro ao processar foto ${file.name}:`, error);
					}
				}
				
				// Atualizar status final
				const uploadStatus = document.getElementById('uploadStatus');
				if (uploadStatus) {
					uploadStatus.textContent = fotosEnviadas.length > 0 
						? `✅ ${fotosEnviadas.length} foto(s) enviada(s) com sucesso`
						: '⚠️ Nenhuma foto foi enviada';
				}
				
				// Dar tempo para o usuário ver o resultado
				await new Promise(resolve => setTimeout(resolve, 1000));
				
				// Remover barra de progresso
				progressDiv.remove();
				
				// Atualizar avaria com nomes das fotos (se alguma foi enviada)
				if (fotosEnviadas.length > 0) {
					console.log(`✅ Total de ${fotosEnviadas.length} foto(s) enviadas com sucesso`);
					
					try {
						// Converter array de objetos para array de nomes de arquivos
						const nomesArquivos = fotosEnviadas.map(foto => foto.nome_arquivo);
						
						await DataService.updateAvaria(avariaId, {
							fotos: JSON.stringify(nomesArquivos)
						});
						console.log('✅ Avaria atualizada com informações das fotos');
					} catch (updateError) {
						console.warn('⚠️ Não foi possível atualizar avaria com fotos:', updateError.message);
					}
				} else {
					console.log('ℹ️ Nenhuma foto foi enviada com sucesso');
				}
			} else {
				console.log('ℹ️ Nenhuma foto selecionada para envio');
			}

			// 3. Atualizar localmente
			avaria.id = avariaId;
			avaria.fotos = fotosEnviadas.map(f => f.nome_arquivo);
			this.avarias.push(avaria);
			
			console.log('✅ Avaria salva localmente:', avaria);
			
			// 4. Mostrar mensagem de sucesso
			let mensagemSucesso = '✅ Comunicação de avaria enviada com sucesso!';
			
			if (fotosEnviadas.length > 0) {
				mensagemSucesso += `\n📸 ${fotosEnviadas.length} foto(s) anexada(s).`;
			}
			
			avariaSuccess.textContent = mensagemSucesso;
			avariaSuccess.style.display = 'block';
			avariaError.style.display = 'none';
			
			// 5. Limpar formulário após 3 segundos
			setTimeout(() => {
				this.limparFormularioAvaria();
				
				// Recarregar a página
				this.loadAvariaPage(document.getElementById('contentArea'));
				
				console.log('✅ Formulário limpo e página recarregada');
			}, 3000);

		} catch (error) {
			console.error('❌ Erro ao registrar avaria:', error);
			
			avariaError.textContent = 'Erro ao registrar avaria: ' + error.message;
			avariaError.style.display = 'block';
			avariaSuccess.style.display = 'none';
			
			// Reabilitar botão
			submitBtn.disabled = false;
			submitBtn.innerHTML = originalText;
		}
	}

	// FUNÇÃO AUXILIAR: Limpar formulário de avaria
	limparFormularioAvaria() {
		const submitBtn = document.querySelector('#avariaForm .btn-primary');
		const originalText = '<span class="btn-icon">⚠️</span>Enviar Comunicação de Avaria';
		
		// Limpar formulário
		document.getElementById('avariaForm').reset();
		
		// Limpar fotos selecionadas
		this.fotosSelecionadas = [];
		
		// Limpar preview
		const previewContainer = document.getElementById('previewContainer');
		const fileCounter = document.getElementById('fileCounter');
		if (previewContainer) previewContainer.innerHTML = '';
		if (fileCounter) fileCounter.textContent = '0 fotos selecionadas';
		
		// Resetar input de arquivo
		const fileInput = document.getElementById('fotosAvaria');
		if (fileInput) fileInput.value = '';
		
		// Reabilitar botão
		submitBtn.disabled = false;
		submitBtn.innerHTML = originalText;
		
		// Preencher data atual
		const today = new Date().toISOString().split('T')[0];
		const dataInput = document.getElementById('avariaData');
		if (dataInput) dataInput.value = today;
	}

	// FUNÇÃO AUXILIAR OTIMIZADA: Enviar foto para o servidor
	async enviarFotoParaServidor(formData) {
		try {
			console.log('🔍 [enviarFotoParaServidor] Iniciando envio...');
			
			// Verificar tamanho do arquivo
			const file = formData.get('foto');
			// MODIFICAÇÃO: Aumentado de 3MB para 15MB
			// O cálculo correto é: 15 * 1024 * 1024 = 15728640 bytes
			if (file && file.size > 15728640) {  // CORREÇÃO: use o valor numérico direto
				console.warn('⚠️ Arquivo muito grande:', file.size, 'bytes');
				return {
					success: false,
					message: 'Arquivo excede 15MB'  // ATUALIZAR mensagem também
				};
			}
			
			// Enviar requisição
			const response = await fetch('./api/upload_foto.php', {
				method: 'POST',
				body: formData
				// NÃO adicionar headers - o navegador define automaticamente
			});
			
			console.log('🔍 Status da resposta:', response.status, response.statusText);
			
			if (!response.ok) {
				throw new Error(`HTTP ${response.status}: ${response.statusText}`);
			}
			
			// Tentar parsear resposta
			let result;
			try {
				const responseText = await response.text();
				console.log('🔍 Resposta bruta:', responseText.substring(0, 200) + '...');
				
				result = JSON.parse(responseText);
			} catch (parseError) {
				console.error('❌ Erro ao parsear resposta:', parseError);
				return {
					success: false,
					message: 'Resposta inválida do servidor'
				};
			}
			
			console.log('🔍 Resposta parseada:', result);
			return result;
			
		} catch (error) {
			console.error('❌ Erro no upload:', error);
			return {
				success: false,
				message: error.message || 'Erro de conexão'
			};
		}
	}
		
	// FUNÇÃO COMPLETA CORRIGIDA COM BOTÕES NO ESTILO PADRÃO
	verDetalhesAvaria(avariaId) {
		const avaria = this.avarias.find(a => a.id === avariaId);
		if (!avaria) {
			alert('Comunicação de avaria não encontrada!');
			return;
		}

		const container = document.getElementById('contentArea');
		
		// Converter problemas de JSON para array se necessário
		const problemasArray = typeof avaria.problemas === 'string' ? 
			JSON.parse(avaria.problemas) : avaria.problemas || [];
		
		// Buscar dados completos do motorista
		const motorista = this.motoristas.find(m => m.id === avaria.motorista_id);
		
		// Processar fotos
		let fotos = [];
		try {
			if (avaria.fotos) {
				if (typeof avaria.fotos === 'string') {
					fotos = JSON.parse(avaria.fotos);
				} else if (Array.isArray(avaria.fotos)) {
					fotos = avaria.fotos;
				}
			}
		} catch (error) {
			console.error('Erro ao processar fotos da avaria:', error);
			fotos = [];
		}

		// Gerar HTML das fotos com botões no estilo padrão
		let fotosHTML = '';
		if (fotos && fotos.length > 0) {
			fotosHTML = `
				<div class="info-section">
					<h3>📸 Fotos da Avaria</h3>
					<div class="fotos-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 15px; margin-top: 15px;">
						${fotos.map((foto, index) => {
							const fotoUrl = `./api/view_foto.php?foto=${encodeURIComponent(foto)}`;
							const fallbackSVG = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMiIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkZvdG8gbsOjbyBjYXJyZWdhZGE8L3RleHQ+PC9zdmc+';
							
							return `
								<div class="foto-item" style="border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.05); position: relative;">
									<img src="${fotoUrl}" 
										 alt="Foto ${index + 1} da avaria" 
										 style="width: 100%; height: 150px; object-fit: cover; cursor: pointer; background: #f8f9fa;"
										 onclick="window.open('${fotoUrl}', '_blank')"
										 onerror="this.onerror=null; this.src='${fallbackSVG}'; this.style.background='#f8f9fa';">
									<div style="position: absolute; top: 5px; right: 5px; background: rgba(30, 60, 114, 0.9); color: white; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: bold;">
										${index + 1}
									</div>
									<div style="padding: 10px; text-align: center; background: white; font-size: 11px; border-top: 1px solid #e0e0e0;">
										<div style="font-weight: 500; color: #333; margin-bottom: 3px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
											${foto.length > 20 ? foto.substring(0, 17) + '...' : foto}
										</div>
										<small style="color: #666; font-size: 9px;">
											${this.formatarTamanhoArquivo(avaria.tamanho_fotos?.[index]) || ''}
										</small>
									</div>
								</div>
							`;
						}).join('')}
					</div>
					
					<!-- Botões de ação para fotos NO ESTILO PADRÃO -->
					<div style="display: flex; gap: 10px; margin-top: 15px; flex-wrap: wrap;">
						<button onclick="frotaSystem.downloadTodasFotos(${JSON.stringify(fotos).replace(/"/g, '&quot;')})" 
								class="btn-secondary" 
								style="background: white; color: #1e3c72; border: 1px solid #1e3c72; padding: 8px 16px; border-radius: 6px; font-size: 14px; cursor: pointer; display: flex; align-items: center; gap: 5px; transition: all 0.2s;">
							<span>📥</span>
							Baixar Todas as Fotos
						</button>
						
						<button onclick="frotaSystem.visualizarTodasFotos(${JSON.stringify(fotos).replace(/"/g, '&quot;')})" 
								class="btn-secondary" 
								style="background: white; color: #1e3c72; border: 1px solid #1e3c72; padding: 8px 16px; border-radius: 6px; font-size: 14px; cursor: pointer; display: flex; align-items: center; gap: 5px; transition: all 0.2s;">
							<span>🖼️</span>
							Visualizar Todas em Galeria
						</button>
					</div>
					
					<p style="margin-top: 15px; color: #666; font-size: 14px; background: #f8f9fa; padding: 10px; border-radius: 6px; border-left: 4px solid #1e3c72;">
						<strong>Total de fotos:</strong> ${fotos.length}<br>
						<strong>Instruções:</strong> Clique em qualquer foto para visualizá-la em tamanho maior em uma nova aba.
					</p>
				</div>
			`;
		} else {
			fotosHTML = `
				<div class="info-section">
					<h3>📸 Fotos da Avaria</h3>
					<div style="text-align: center; padding: 40px; background: white; border-radius: 8px; border: 2px dashed #ddd;">
						<div style="font-size: 48px; color: #ccc; margin-bottom: 15px;">📷</div>
						<h4 style="color: #666; margin-bottom: 10px;">Nenhuma foto disponível</h4>
						<p style="color: #888; font-size: 14px; margin-bottom: 15px;">
							Esta comunicação de avaria não possui fotos anexadas.
						</p>
						
						${avaria.tem_fotos ? `
							<button onclick="frotaSystem.carregarFotosAvaria('${avaria.id}')" 
									class="btn-primary"
									style="background: #1e3c72; color: white; border: none; padding: 8px 16px; border-radius: 6px; font-size: 14px; cursor: pointer; display: flex; align-items: center; gap: 5px; margin: 0 auto;">
								<span>🔄</span>
								Buscar Fotos no Servidor
							</button>
						` : ''}
					</div>
				</div>
			`;
		}

		const detalhesHTML = `
			<div class="page-content fade-in">
				<div class="form-section">
					<!-- Header com botões no estilo padrão -->
					<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem;">
						<div>
							<h2 style="margin: 0; color: #1e3c72;">📋 Detalhes da Comunicação de Avaria</h2>
							<p style="margin: 5px 0 0 0; color: #666; font-size: 14px;">
								ID: ${avaria.id} | Registrada em: ${new Date(avaria.created_at || Date.now()).toLocaleString('pt-BR')}
							</p>
						</div>
						<div style="display: flex; gap: 10px; flex-wrap: wrap;">
							<!-- Botão Voltar -->
							<button onclick="frotaSystem.loadVisualizarAvariasPage(document.getElementById('contentArea'))" 
									style="background: white; color: #1e3c72; border: 1px solid #1e3c72; padding: 10px 20px; border-radius: 6px; font-size: 14px; cursor: pointer; display: flex; align-items: center; gap: 8px; transition: all 0.2s;">
								<span style="font-size: 16px;">←</span>
								Voltar para Lista
							</button>
							
							<!-- Botão Exportar PDF -->
							<button onclick="frotaSystem.exportarDetalhesAvariaPDF('${avaria.id}')" 
									style="background: white; color: #1e3c72; border: 1px solid #1e3c72; padding: 10px 20px; border-radius: 6px; font-size: 14px; cursor: pointer; display: flex; align-items: center; gap: 8px; transition: all 0.2s;">
								<span style="font-size: 16px;">📄</span>
								Exportar PDF
							</button>
						</div>
					</div>
					
					<!-- Cards de resumo -->
					<div class="cards-grid" style="margin-bottom: 2rem;">
						<div class="card" style="cursor: pointer;" onclick="frotaSystem.copiarParaClipboard('${avaria.placa}')">
							<h3>Placa</h3>
							<p style="font-size: 18px; font-weight: bold; color: #1e3c72;">${avaria.placa}</p>
						</div>
						<div class="card">
							<h3>Patrimônio</h3>
							<p style="font-size: 18px; font-weight: bold; color: #1e3c72;">${avaria.patrimonio}</p>
						</div>
						<div class="card">
							<h3>Modelo/Viatura</h3>
							<p style="font-size: 16px; color: #333;">${avaria.tipo_viatura || avaria.tipoViatura || 'Não informado'}</p>
						</div>
						<div class="card">
							<h3>Status</h3>
							<p><span class="status-badge ${this.getStatusClassAvaria(avaria.status)}" style="font-size: 14px; padding: 6px 12px;">
								${this.formatarStatusAvaria(avaria.status)}
							</span></p>
						</div>
					</div>

					<div class="form-grid">
						<!-- Seção de Dados da Viatura -->
						<div class="info-section">
							<h3>🚗 Dados da Viatura</h3>
							<div class="form-row">
								<div class="form-group">
									<label>Data da Verificação</label>
									<div class="info-field">
										${new Date(avaria.data_verificacao || avaria.data).toLocaleDateString('pt-BR')}
									</div>
								</div>
								<div class="form-group">
									<label>Quilometragem</label>
									<div class="info-field">
										${avaria.km_atual || avaria.kmAtual || '0'} km
									</div>
								</div>
								<div class="form-group">
									<label>Data do Registro</label>
									<div class="info-field">
										${new Date(avaria.created_at || avaria.timestamp).toLocaleString('pt-BR')}
									</div>
								</div>
							</div>
						</div>

						<!-- Seção de Problemas -->
						<div class="info-section">
							<h3>🔍 Problemas Identificados</h3>
							<div class="problemas-container">
								${problemasArray.map((problema, index) => `
									<div class="problema-item" style="display: flex; align-items: flex-start; padding: 12px; background: white; border-radius: 8px; margin-bottom: 8px; border: 1px solid #e0e0e0; border-left: 4px solid #dc2626;">
										<div style="background: #dc2626; color: white; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; margin-right: 12px; flex-shrink: 0;">
											${index + 1}
										</div>
										<div style="flex: 1; color: #333; line-height: 1.5;">
											${problema}
										</div>
									</div>
								`).join('')}
							</div>
							<p style="margin-top: 15px; color: #666; font-size: 14px;">
								<strong>Total de problemas identificados:</strong> ${problemasArray.length}
							</p>
						</div>

						<!-- Seção de Observações -->
						${avaria.observacoes ? `
						<div class="info-section">
							<h3>📝 Observações / Relato do Motorista</h3>
							<div class="observacoes-content" style="background: white; padding: 16px; border-radius: 8px; border: 1px solid #e0e0e0; color: #333; line-height: 1.6; white-space: pre-line;">
								${avaria.observacoes}
							</div>
						</div>
						` : ''}
						
						<!-- Seção de Fotos -->
						${fotosHTML}

						<!-- Seção do Relator -->
						<div class="info-section">
							<h3>👤 Dados do Relator</h3>
							<div class="form-row">
								<div class="form-group">
									<label>Graduação</label>
									<div class="info-field">
										${motorista?.graduacao || avaria.graduacao || 'Não informado'}
									</div>
								</div>
								<div class="form-group">
									<label>Matrícula</label>
									<div class="info-field">
										${motorista?.matricula || avaria.matricula || 'Não informado'}
									</div>
								</div>
								<div class="form-group">
									<label>Nome de Guerra</label>
									<div class="info-field">
										${motorista?.nome_guerra || motorista?.nomeGuerra || avaria.nome || 'Não informado'}
									</div>
								</div>
							</div>
							<div class="form-row">
								<div class="form-group full-width">
									<label>Assinatura (Nome Completo)</label>
									<div class="info-field" style="font-weight: 500;">
										${motorista?.nome_completo || motorista?.nomeCompleto || avaria.assinatura || 'Não informado'}
									</div>
								</div>
							</div>
						</div>

						<!-- Botões de Ação NO ESTILO PADRÃO -->
						<div class="form-row">
							<div class="form-group full-width" style="text-align: center; margin-top: 2rem; padding-top: 1.5rem; border-top: 2px solid #f0f0f0;">
								<div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
									
																<!-- Botão Voltar -->
									<button onclick="frotaSystem.loadVisualizarAvariasPage(document.getElementById('contentArea'))" 
											style="background: white; color: #1e3c72; border: 1px solid #1e3c72; padding: 10px 20px; border-radius: 6px; font-size: 14px; cursor: pointer; display: flex; align-items: center; gap: 8px; transition: all 0.2s;">
										<span style="font-size: 16px;">←</span>
										Voltar para Lista
									</button>
									
									<!-- Botão Gerar PDF -->
									<button onclick="frotaSystem.exportarDetalhesAvariaPDF('${avaria.id}')" 
											style="background: white; color: #1e3c72; border: 1px solid #1e3c72; padding: 12px 24px; border-radius: 6px; font-size: 14px; cursor: pointer; display: flex; align-items: center; gap: 8px; transition: all 0.2s; font-weight: 500;">
										<span style="font-size: 16px;">📄</span>
										Gerar PDF
									</button>
									
									<!-- Botão Excluir -->
									<button onclick="frotaSystem.excluirAvaria('${avaria.id}')" 
											style="background: white; color: #dc2626; border: 1px solid #dc2626; padding: 12px 24px; border-radius: 6px; font-size: 14px; cursor: pointer; display: flex; align-items: center; gap: 8px; transition: all 0.2s; font-weight: 500;">
										<span style="font-size: 16px;">🗑️</span>
										Excluir Comunicação
									</button>
								</div>
								
								<div style="margin-top: 1rem; font-size: 12px; color: #666;">
									<p>Última atualização: ${new Date(avaria.updated_at || avaria.created_at || Date.now()).toLocaleString('pt-BR')}</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		`;

		container.innerHTML = detalhesHTML;
		
		// Adicionar estilos CSS dinâmicos com efeitos de hover
		this.adicionarEstilosDetalhesAvaria();
	}

	// FUNÇÃO AUXILIAR: Adicionar estilos para a página de detalhes
	adicionarEstilosDetalhesAvaria() {
		const styleId = 'estilos-detalhes-avaria';
		
		// Remover estilos anteriores se existirem
		const existingStyle = document.getElementById(styleId);
		if (existingStyle) {
			existingStyle.remove();
		}
		
		// Criar novos estilos com efeitos de hover para botões
		const style = document.createElement('style');
		style.id = styleId;
		style.textContent = `
			.info-section {
				margin-bottom: 2rem;
				padding: 1.5rem;
				background: white;
				border-radius: 10px;
				box-shadow: 0 2px 4px rgba(0,0,0,0.05);
				border-left: 4px solid #1e3c72;
			}
			
			.info-section h3 {
				color: #1e3c72;
				margin-top: 0;
				margin-bottom: 1rem;
				padding-bottom: 0.5rem;
				border-bottom: 1px solid #eaeaea;
			}
			
			.info-field {
				padding: 10px 12px;
				background: #f8f9fa;
				border-radius: 6px;
				border: 1px solid #e0e0e0;
				color: #333;
				font-size: 14px;
				min-height: 40px;
				display: flex;
				align-items: center;
			}
			
			.problemas-container {
				max-height: 300px;
				overflow-y: auto;
				padding-right: 5px;
			}
			
			.foto-item {
				transition: transform 0.2s, box-shadow 0.2s;
				background: white;
			}
			
			.foto-item:hover {
				transform: translateY(-2px);
				box-shadow: 0 4px 8px rgba(0,0,0,0.1);
			}
			
			/* Efeitos de hover para botões brancos com borda azul */
			button[style*="background: white; color: #1e3c72; border: 1px solid #1e3c72"]:hover {
				background: #1e3c72 !important;
				color: white !important;
				transform: translateY(-1px);
				box-shadow: 0 4px 6px rgba(30, 60, 114, 0.2);
			}
			
			/* Efeitos de hover para botão de excluir */
			button[style*="background: white; color: #dc2626; border: 1px solid #dc2626"]:hover {
				background: #dc2626 !important;
				color: white !important;
				transform: translateY(-1px);
				box-shadow: 0 4px 6px rgba(220, 38, 38, 0.2);
			}
			
			/* Botões de download/visualização */
			.btn-secondary:hover {
				background: #1e3c72 !important;
				color: white !important;
				border-color: #1e3c72 !important;
				transform: translateY(-1px);
			}
			
			/* Botão primário */
			.btn-primary:hover {
				background: #2a5298 !important;
				transform: translateY(-1px);
			}
			
			@media (max-width: 768px) {
				.fotos-grid {
					grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)) !important;
				}
				
				.cards-grid {
					grid-template-columns: 1fr 1fr !important;
				}
			}
			
			@media (max-width: 480px) {
				.fotos-grid {
					grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)) !important;
				}
				
				.cards-grid {
					grid-template-columns: 1fr !important;
				}
			}
		`;
		
		document.head.appendChild(style);
	}

	// ATUALIZE também as funções auxiliares para usar o estilo padrão:
	// FUNÇÃO AUXILIAR: Visualizar todas as fotos em galeria
	visualizarTodasFotos(fotos) {
		if (!fotos || fotos.length === 0) {
			alert('Nenhuma foto para visualizar.');
			return;
		}
		
		const galeriaHTML = `
			<!DOCTYPE html>
			<html lang="pt-BR">
			<head>
				<meta charset="UTF-8">
				<meta name="viewport" content="width=device-width, initial-scale=1.0">
				<title>Galeria de Fotos da Avaria</title>
				<style>
					body {
						font-family: 'Segoe UI', system-ui, sans-serif;
						margin: 0;
						padding: 20px;
						background: #f8f9fa;
						color: #333;
					}
					.galeria-container {
						max-width: 1200px;
						margin: 0 auto;
						background: white;
						padding: 20px;
						border-radius: 10px;
						box-shadow: 0 2px 8px rgba(0,0,0,0.1);
					}
					.galeria-header {
						display: flex;
						justify-content: space-between;
						align-items: center;
						margin-bottom: 20px;
						padding-bottom: 15px;
						border-bottom: 1px solid #e0e0e0;
					}
					.galeria-grid {
						display: grid;
						grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
						gap: 15px;
					}
					.foto-galeria {
						border-radius: 8px;
						overflow: hidden;
						cursor: pointer;
						transition: transform 0.3s;
						background: white;
						border: 1px solid #e0e0e0;
					}
					.foto-galeria:hover {
						transform: scale(1.03);
						box-shadow: 0 4px 12px rgba(0,0,0,0.15);
					}
					.foto-galeria img {
						width: 100%;
						height: 150px;
						object-fit: cover;
						display: block;
					}
					.foto-info {
						padding: 10px;
						font-size: 12px;
						background: white;
					}
					.foto-info div {
						overflow: hidden;
						text-overflow: ellipsis;
						white-space: nowrap;
					}
					.modal-overlay {
						position: fixed;
						top: 0;
						left: 0;
						right: 0;
						bottom: 0;
						background: rgba(0,0,0,0.9);
						display: flex;
						align-items: center;
						justify-content: center;
						z-index: 10000;
					}
					.modal-imagem {
						max-width: 90%;
						max-height: 90%;
						border-radius: 8px;
						box-shadow: 0 0 30px rgba(0,0,0,0.5);
					}
					.close-modal {
						position: absolute;
						top: 20px;
						right: 20px;
						background: rgba(255,255,255,0.1);
						border: none;
						color: white;
						width: 40px;
						height: 40px;
						border-radius: 50%;
						font-size: 24px;
						cursor: pointer;
					}
					.btn-fechar {
						background: white;
						color: #1e3c72;
						border: 1px solid #1e3c72;
						padding: 10px 20px;
						border-radius: 6px;
						cursor: pointer;
						font-size: 14px;
						transition: all 0.2s;
					}
					.btn-fechar:hover {
						background: #1e3c72;
						color: white;
					}
				</style>
			</head>
			<body>
				<div class="galeria-container">
					<div class="galeria-header">
						<h1 style="margin: 0; color: #1e3c72;">📸 Galeria de Fotos (${fotos.length} foto${fotos.length !== 1 ? 's' : ''})</h1>
						<button class="btn-fechar" onclick="window.close()">
							Fechar Galeria
						</button>
					</div>
					<div class="galeria-grid">
						${fotos.map((foto, index) => {
							const fotoUrl = `./api/view_foto.php?foto=${encodeURIComponent(foto)}`;
							return `
								<div class="foto-galeria" onclick="abrirModal('${fotoUrl}', '${foto}')">
									<img src="${fotoUrl}" alt="Foto ${index + 1}" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZmZmIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzMzMyIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkZvdG8gJDIwMHgxNTA8L3RleHQ+PC9zdmc+'>
									<div class="foto-info">
										<div><strong>Foto ${index + 1}</strong></div>
										<div style="color: #666;">${foto}</div>
									</div>
								</div>
							`;
						}).join('')}
					</div>
				</div>
				
				<script>
					function abrirModal(src, title) {
						const modal = document.createElement('div');
						modal.className = 'modal-overlay';
						modal.innerHTML = \`
							<img class="modal-imagem" src="\${src}" alt="\${title}">
							<button class="close-modal" onclick="this.closest('.modal-overlay').remove()">×</button>
						\`;
						document.body.appendChild(modal);
						
						modal.addEventListener('click', function(e) {
							if (e.target === modal) {
								modal.remove();
							}
						});
					}
				</script>
			</body>
			</html>
		`;
		
		const galeriaWindow = window.open('', '_blank');
		galeriaWindow.document.write(galeriaHTML);
		galeriaWindow.document.close();
	}

	// FUNÇÃO AUXILIAR: Baixar todas as fotos
	async downloadTodasFotos(fotos) {
		if (!fotos || fotos.length === 0) {
			alert('Nenhuma foto para baixar.');
			return;
		}
		
		const confirmed = confirm(`Deseja baixar todas as ${fotos.length} fotos?\n\nAs fotos serão baixadas uma por uma.`);
		if (!confirmed) return;
		
		const aviso = document.createElement('div');
		aviso.style.cssText = `
			position: fixed;
			top: 20px;
			right: 20px;
			background: white;
			color: #1e3c72;
			padding: 15px;
			border-radius: 8px;
			z-index: 10000;
			box-shadow: 0 4px 12px rgba(0,0,0,0.15);
			max-width: 300px;
			border: 1px solid #1e3c72;
		`;
		aviso.innerHTML = `
			<strong style="color: #1e3c72;">📥 Baixando fotos...</strong>
			<div style="margin-top: 10px; font-size: 14px; color: #666;">
				<div id="downloadProgress">Preparando download...</div>
				<div style="margin-top: 10px; display: flex; align-items: center; gap: 10px;">
					<div style="flex: 1; height: 4px; background: #e0e0e0; border-radius: 2px; overflow: hidden;">
						<div id="downloadBar" style="width: 0%; height: 100%; background: #1e3c72; transition: width 0.3s;"></div>
					</div>
					<span id="downloadCount" style="font-size: 12px; color: #666;">0/${fotos.length}</span>
				</div>
			</div>
		`;
		document.body.appendChild(aviso);
		
		try {
			for (let i = 0; i < fotos.length; i++) {
				const foto = fotos[i];
				const fotoUrl = `./api/view_foto.php?foto=${encodeURIComponent(foto)}`;
				
				// Atualizar progresso
				document.getElementById('downloadProgress').textContent = `Baixando: ${foto}`;
				document.getElementById('downloadCount').textContent = `${i + 1}/${fotos.length}`;
				document.getElementById('downloadBar').style.width = `${((i + 1) / fotos.length) * 100}%`;
				
				// Criar link de download
				const link = document.createElement('a');
				link.href = fotoUrl;
				link.download = foto;
				link.style.display = 'none';
				document.body.appendChild(link);
				link.click();
				document.body.removeChild(link);
				
				// Aguardar um pouco entre downloads
				await new Promise(resolve => setTimeout(resolve, 500));
			}
			
			aviso.innerHTML = `
				<strong style="color: #059669;">✅ Download concluído!</strong>
				<div style="margin-top: 10px; font-size: 14px; color: #666;">
					${fotos.length} foto${fotos.length !== 1 ? 's' : ''} baixada${fotos.length !== 1 ? 's' : ''} com sucesso.
				</div>
			`;
			
			// Remover aviso após 3 segundos
			setTimeout(() => {
				aviso.remove();
			}, 3000);
			
		} catch (error) {
			console.error('Erro ao baixar fotos:', error);
			aviso.innerHTML = `
				<strong style="color: #dc2626;">❌ Erro no download</strong>
				<div style="margin-top: 10px; font-size: 14px; color: #666;">
					${error.message}
				</div>
			`;
			aviso.style.border = '1px solid #dc2626';
			
			setTimeout(() => {
				aviso.remove();
			}, 5000);
		}
	}

	// FUNÇÃO AUXILIAR: Adicionar estilos para a página de detalhes
	adicionarEstilosDetalhesAvaria() {
		const styleId = 'estilos-detalhes-avaria';
		
		// Remover estilos anteriores se existirem
		const existingStyle = document.getElementById(styleId);
		if (existingStyle) {
			existingStyle.remove();
		}
		
		// Criar novos estilos
		const style = document.createElement('style');
		style.id = styleId;
		style.textContent = `
			.info-section {
				margin-bottom: 2rem;
				padding: 1.5rem;
				background: white;
				border-radius: 10px;
				box-shadow: 0 2px 4px rgba(0,0,0,0.05);
				border-left: 4px solid #1e3c72;
			}
			
			.info-section h3 {
				color: #1e3c72;
				margin-top: 0;
				margin-bottom: 1rem;
				padding-bottom: 0.5rem;
				border-bottom: 1px solid #eaeaea;
			}
			
			.info-field {
				padding: 10px 12px;
				background: #f8f9fa;
				border-radius: 6px;
				border: 1px solid #e0e0e0;
				color: #333;
				font-size: 14px;
				min-height: 40px;
				display: flex;
				align-items: center;
			}
			
			.problemas-container {
				max-height: 300px;
				overflow-y: auto;
				padding-right: 5px;
			}
			
			.problemas-container::-webkit-scrollbar {
				width: 6px;
			}
			
			.problemas-container::-webkit-scrollbar-track {
				background: #f1f1f1;
				border-radius: 3px;
			}
			
			.problemas-container::-webkit-scrollbar-thumb {
				background: #c1c1c1;
				border-radius: 3px;
			}
			
			.foto-item {
				transition: transform 0.2s, box-shadow 0.2s;
			}
			
			.foto-item:hover {
				transform: translateY(-2px);
				box-shadow: 0 4px 8px rgba(0,0,0,0.15);
			}
			
			.foto-item img {
				transition: opacity 0.3s;
			}
			
			.foto-item img:hover {
				opacity: 0.9;
			}
			
			.btn-danger {
				background: linear-gradient(135deg, #dc2626, #b91c1c);
				color: white;
				border: none;
				border-radius: 6px;
				padding: 10px 20px;
				font-weight: 500;
				cursor: pointer;
				transition: all 0.2s;
			}
			
			.btn-danger:hover {
				background: linear-gradient(135deg, #b91c1c, #991b1b);
				transform: translateY(-1px);
				box-shadow: 0 4px 6px rgba(220, 38, 38, 0.2);
			}
			
			.btn-primary {
				background: linear-gradient(135deg, #1e3c72, #2a5298);
			}
			
			.btn-secondary {
				background: linear-gradient(135deg, #4b5563, #6b7280);
			}
			
			@media (max-width: 768px) {
				.fotos-grid {
					grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)) !important;
				}
				
				.cards-grid {
					grid-template-columns: 1fr 1fr !important;
				}
			}
			
			@media (max-width: 480px) {
				.fotos-grid {
					grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)) !important;
				}
				
				.cards-grid {
					grid-template-columns: 1fr !important;
				}
			}
		`;
		
		document.head.appendChild(style);
	}

	// FUNÇÃO AUXILIAR: Formatar tamanho do arquivo
	formatarTamanhoArquivo(bytes) {
		if (!bytes || bytes === 0) return '';
		if (bytes < 1024) return bytes + ' B';
		if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
		return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
	}

	// FUNÇÃO AUXILIAR: Copiar para clipboard
	copiarParaClipboard(texto) {
		navigator.clipboard.writeText(texto).then(() => {
			alert(`"${texto}" copiado para a área de transferência!`);
		}).catch(err => {
			console.error('Erro ao copiar:', err);
		});
	}

	// FUNÇÃO AUXILIAR: Visualizar todas as fotos em galeria
	visualizarTodasFotos(fotos) {
		if (!fotos || fotos.length === 0) {
			alert('Nenhuma foto para visualizar.');
			return;
		}
		
		const galeriaHTML = `
			<!DOCTYPE html>
			<html lang="pt-BR">
			<head>
				<meta charset="UTF-8">
				<meta name="viewport" content="width=device-width, initial-scale=1.0">
				<title>Galeria de Fotos da Avaria</title>
				<style>
					body {
						font-family: 'Segoe UI', system-ui, sans-serif;
						margin: 0;
						padding: 20px;
						background: #1a1a1a;
						color: white;
					}
					.galeria-container {
						max-width: 1200px;
						margin: 0 auto;
					}
					.galeria-header {
						display: flex;
						justify-content: space-between;
						align-items: center;
						margin-bottom: 20px;
						padding-bottom: 15px;
						border-bottom: 1px solid #444;
					}
					.galeria-grid {
						display: grid;
						grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
						gap: 15px;
					}
					.foto-galeria {
						border-radius: 8px;
						overflow: hidden;
						cursor: pointer;
						transition: transform 0.3s;
						background: #2a2a2a;
					}
					.foto-galeria:hover {
						transform: scale(1.03);
					}
					.foto-galeria img {
						width: 100%;
						height: 150px;
						object-fit: cover;
						display: block;
					}
					.foto-info {
						padding: 10px;
						font-size: 12px;
					}
					.foto-info div {
						overflow: hidden;
						text-overflow: ellipsis;
						white-space: nowrap;
					}
					.modal-overlay {
						position: fixed;
						top: 0;
						left: 0;
						right: 0;
						bottom: 0;
						background: rgba(0,0,0,0.9);
						display: flex;
						align-items: center;
						justify-content: center;
						z-index: 10000;
					}
					.modal-imagem {
						max-width: 90%;
						max-height: 90%;
						border-radius: 8px;
					}
					.close-modal {
						position: absolute;
						top: 20px;
						right: 20px;
						background: rgba(255,255,255,0.1);
						border: none;
						color: white;
						width: 40px;
						height: 40px;
						border-radius: 50%;
						font-size: 24px;
						cursor: pointer;
					}
				</style>
			</head>
			<body>
				<div class="galeria-container">
					<div class="galeria-header">
						<h1>📸 Galeria de Fotos (${fotos.length} foto${fotos.length !== 1 ? 's' : ''})</h1>
						<button onclick="window.close()" style="background: #dc2626; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer;">
							Fechar Galeria
						</button>
					</div>
					<div class="galeria-grid">
						${fotos.map((foto, index) => {
							const fotoUrl = `./api/view_foto.php?foto=${encodeURIComponent(foto)}`;
							return `
								<div class="foto-galeria" onclick="abrirModal('${fotoUrl}', '${foto}')">
									<img src="${fotoUrl}" alt="Foto ${index + 1}" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMmEyYTJhIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkZvdG8gJDIwMHgxNTA8L3RleHQ+PC9zdmc+'">
									<div class="foto-info">
										<div><strong>Foto ${index + 1}</strong></div>
										<div>${foto}</div>
									</div>
								</div>
							`;
						}).join('')}
					</div>
				</div>
				
				<script>
					function abrirModal(src, title) {
						const modal = document.createElement('div');
						modal.className = 'modal-overlay';
						modal.innerHTML = \`
							<img class="modal-imagem" src="\${src}" alt="\${title}">
							<button class="close-modal" onclick="this.closest('.modal-overlay').remove()">×</button>
						\`;
						document.body.appendChild(modal);
						
						modal.addEventListener('click', function(e) {
							if (e.target === modal) {
								modal.remove();
							}
						});
					}
				</script>
			</body>
			</html>
		`;
		
		const galeriaWindow = window.open('', '_blank');
		galeriaWindow.document.write(galeriaHTML);
		galeriaWindow.document.close();
	}

	// FUNÇÃO AUXILIAR: Baixar todas as fotos
	async downloadTodasFotos(fotos) {
		if (!fotos || fotos.length === 0) {
			alert('Nenhuma foto para baixar.');
			return;
		}
		
		const confirmed = confirm(`Deseja baixar todas as ${fotos.length} fotos?\n\nAs fotos serão baixadas uma por uma.`);
		if (!confirmed) return;
		
		const aviso = document.createElement('div');
		aviso.style.cssText = `
			position: fixed;
			top: 20px;
			right: 20px;
			background: #1e3c72;
			color: white;
			padding: 15px;
			border-radius: 8px;
			z-index: 10000;
			box-shadow: 0 4px 6px rgba(0,0,0,0.1);
			max-width: 300px;
		`;
		aviso.innerHTML = `
			<strong>📥 Baixando fotos...</strong>
			<div style="margin-top: 10px; font-size: 14px;">
				<div id="downloadProgress">Preparando download...</div>
				<div style="margin-top: 10px; display: flex; align-items: center; gap: 10px;">
					<div style="flex: 1; height: 4px; background: rgba(255,255,255,0.3); border-radius: 2px; overflow: hidden;">
						<div id="downloadBar" style="width: 0%; height: 100%; background: white; transition: width 0.3s;"></div>
					</div>
					<span id="downloadCount" style="font-size: 12px;">0/${fotos.length}</span>
				</div>
			</div>
		`;
		document.body.appendChild(aviso);
		
		try {
			for (let i = 0; i < fotos.length; i++) {
				const foto = fotos[i];
				const fotoUrl = `./api/view_foto.php?foto=${encodeURIComponent(foto)}`;
				
				// Atualizar progresso
				document.getElementById('downloadProgress').textContent = `Baixando: ${foto}`;
				document.getElementById('downloadCount').textContent = `${i + 1}/${fotos.length}`;
				document.getElementById('downloadBar').style.width = `${((i + 1) / fotos.length) * 100}%`;
				
				// Criar link de download
				const link = document.createElement('a');
				link.href = fotoUrl;
				link.download = foto;
				link.style.display = 'none';
				document.body.appendChild(link);
				link.click();
				document.body.removeChild(link);
				
				// Aguardar um pouco entre downloads
				await new Promise(resolve => setTimeout(resolve, 500));
			}
			
			aviso.innerHTML = `
				<strong>✅ Download concluído!</strong>
				<div style="margin-top: 10px; font-size: 14px;">
					${fotos.length} foto${fotos.length !== 1 ? 's' : ''} baixada${fotos.length !== 1 ? 's' : ''} com sucesso.
				</div>
			`;
			
			// Remover aviso após 3 segundos
			setTimeout(() => {
				aviso.remove();
			}, 3000);
			
		} catch (error) {
			console.error('Erro ao baixar fotos:', error);
			aviso.innerHTML = `
				<strong>❌ Erro no download</strong>
				<div style="margin-top: 10px; font-size: 14px;">
					${error.message}
				</div>
			`;
			aviso.style.background = '#dc2626';
			
			setTimeout(() => {
				aviso.remove();
			}, 5000);
		}
	}
    
    // FUNÇÃO: Exportar detalhes específicos de uma avaria para PDF
    exportarDetalhesAvariaPDF(avariaId) {
        const avaria = this.avarias.find(a => a.id === avariaId);
        if (!avaria) {
            alert('Avaria não encontrada!');
            return;
        }

        const nomeArquivo = `Detalhes_Avaria_${avaria.placa}_${avaria.data_verificacao || avaria.data}`;
        
        const htmlContent = `
            <div style="font-family: Arial, sans-serif; margin: 20px;">
                <div style="text-align: center; margin-bottom: 20px; border-bottom: 2px solid #1e3c72; padding-bottom: 10px;">
                    <h1 style="color: #1e3c72; margin: 0; font-size: 24px;">DETALHES DA COMUNICAÇÃO DE AVARIA</h1>
                    <h2 style="color: #2a5298; margin: 5px 0; font-size: 18px;">Polícia Militar de Pernambuco</h2>
                </div>
                
                ${this.gerarConteudoDetalhesAvariaPDF(avaria)}
            </div>
        `;

        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
                <head>
                    <title>${nomeArquivo}</title>
                    <style>
                        body { margin: 20px; font-family: Arial, sans-serif; }
                        .section { margin-bottom: 20px; }
                        .section h3 { color: #1e3c72; border-bottom: 1px solid #ddd; padding-bottom: 5px; }
                        .info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; margin: 10px 0; }
                        .info-item { margin-bottom: 8px; }
                        .info-label { font-weight: bold; color: #666; }
                        .problema-item { margin: 5px 0; padding-left: 15px; }
                        .observacoes { background: #f8f9fa; padding: 10px; border-radius: 5px; margin: 10px 0; }
                    </style>
                </head>
                <body>
                    ${htmlContent}
                    <script>
                        setTimeout(() => {
                            window.print();
                        }, 500);
                    </script>
                </body>
            </html>
        `);
        printWindow.document.close();
    }

	// FUNÇÃO AUXILIAR: Gerar conteúdo dos detalhes para PDF
	gerarConteudoDetalhesAvariaPDF(avaria) {
		// ADAPTAÇÃO: Converter problemas de JSON para array se necessário
		const problemasArray = typeof avaria.problemas === 'string' ? 
			JSON.parse(avaria.problemas) : avaria.problemas || [];
			
		// BUSCAR DADOS COMPLETOS DO MOTORISTA
		const motorista = this.motoristas.find(m => m.id === avaria.motorista_id);
		
		// Verificar se há fotos
		let fotosSection = '';
		if (avaria.fotos && avaria.fotos.length > 0) {
			const fotos = typeof avaria.fotos === 'string' ? JSON.parse(avaria.fotos) : avaria.fotos;
			fotosSection = `
				<div class="section">
					<h3>Fotos da Avaria</h3>
					<div style="margin-top: 10px;">
						<p><strong>Total de fotos:</strong> ${fotos.length}</p>
						<div style="font-size: 11px; color: #666; margin-top: 5px;">
							<p>As fotos estão disponíveis no sistema digital em:<br>
							<strong>Caminho:</strong> /api/uploads/avarias/</p>
							<p><strong>Nomes dos arquivos:</strong></p>
							<ul style="padding-left: 15px; margin-top: 5px;">
								${fotos.map((foto, index) => `<li>${index + 1}. ${foto}</li>`).join('')}
							</ul>
						</div>
					</div>
				</div>
			`;
		}
		
		return `
			<div class="section">
				<h3>Dados da Viatura</h3>
				<div class="info-grid">
					<div class="info-item">
						<span class="info-label">Data:</span> ${new Date(avaria.data_verificacao || avaria.data).toLocaleDateString('pt-BR')}
					</div>
					<div class="info-item">
						<span class="info-label">Viatura:</span> ${avaria.tipo_viatura || avaria.tipoViatura}
					</div>
					<div class="info-item">
						<span class="info-label">Placa:</span> ${avaria.placa}
					</div>
					<div class="info-item">
						<span class="info-label">Patrimônio:</span> ${avaria.patrimonio}
					</div>
					<div class="info-item">
						<span class="info-label">KM:</span> ${avaria.km_atual || avaria.kmAtual}
					</div>
					<div class="info-item">
						<span class="info-label">Status:</span> ${this.formatarStatusAvaria(avaria.status)}
					</div>
				</div>
			</div>

			<div class="section">
				<h3>Problemas Identificados</h3>
				${problemasArray.map((problema, index) => `
					<div class="problema-item">${index + 1}. ${problema}</div>
				`).join('')}
			</div>

			${avaria.observacoes ? `
			<div class="section">
				<h3>Observações do Motorista</h3>
				<div class="observacoes">${avaria.observacoes}</div>
			</div>
			` : ''}
			
			<div class="section">
				<h3>Dados do Relator</h3>
				<div class="info-grid">
					<div class="info-item">
						<span class="info-label">Graduação:</span> ${motorista?.graduacao || avaria.graduacao || ''}
					</div>
					<div class="info-item">
						<span class="info-label">Matrícula:</span> ${motorista?.matricula || avaria.matricula || ''}
					</div>
					<div class="info-item">
						<span class="info-label">Nome de Guerra:</span> ${motorista?.nome_guerra || motorista?.nomeGuerra || avaria.nome || ''}
					</div>
					<div class="info-item" style="display: flex; align-items: center;">
						<span class="info-label" style="flex-shrink: 0; white-space: nowrap;">Assinatura:</span>
						<span style="white-space: nowrap; margin-left: 5px;">
							${(motorista?.nome_completo || motorista?.nomeCompleto || avaria.assinatura || '').trim()}
						</span>
					</div>
				</div>
			</div>

			<div style="margin-top: 30px; padding-top: 15px; border-top: 1px solid #ddd; font-size: 10px; color: #666;">
				<strong>Emitido em:</strong> ${new Date().toLocaleString('pt-BR')} | 
				<strong>Por:</strong> Sistema de Gerenciamento de Frota - PMPE
			</div>
		`;
	}
    
	// FUNÇÃO CORRIGIDA: Gerar histórico de avarias do usuário com botão de edição
	gerarHistoricoAvariasUsuario(user, ultimaAvaria = null) {
		if (!user) return '';
		
		const avariasUsuario = this.avarias
			.filter(avaria => avaria.motorista_id === user.id)
			.sort((a, b) => {
				const dataA = new Date(a.data_verificacao || a.created_at || 0);
				const dataB = new Date(b.data_verificacao || b.created_at || 0);
				return dataB - dataA; // Mais recente primeiro
			})
			.slice(0, 10); // Últimas 10 avarias
		
		if (avariasUsuario.length === 0) {
			return `
				<tr>
					<td colspan="6" style="text-align: center; padding: 2rem;">
						<div style="color: #6c757d;">
							<span style="font-size: 3rem;">⚠️</span>
							<p>Nenhuma comunicação registrada</p>
							<small>As comunicações aparecerão aqui</small>
						</div>
					</td>
				</tr>
			`;
		}
		
		return avariasUsuario.map(avaria => {
			// CORREÇÃO: Usar tipo_viatura para a coluna "Viatura"
			const tipoViatura = avaria.tipo_viatura || 'N/E';
			const tipoViaturaText = tipoViatura.length > 20 ? 
				tipoViatura.substring(0, 17) + '...' : tipoViatura;
			
			// CORREÇÃO: Usar placa para a coluna "Placa"
			const placa = avaria.placa || 'N/E';
			
			// Converter problemas para texto
			const problemasArray = typeof avaria.problemas === 'string' ? 
				JSON.parse(avaria.problemas) : avaria.problemas || [];
			const primeiroProblema = problemasArray.length > 0 ? problemasArray[0] : 'Nenhum problema';
			const problemaText = primeiroProblema.length > 30 ? 
				primeiroProblema.substring(0, 27) + '...' : primeiroProblema;
			
			// Verificar se é a última avaria e se pode editar
			const isUltima = ultimaAvaria && ultimaAvaria.id === avaria.id;
			const podeEditar = isUltima && this.verificarPodeEditarAvaria(avaria);
			
			return `
				<tr ${isUltima ? 'style="background-color: #f0f8ff;"' : ''}>
					<td>${this.formatarDataDoBanco(avaria.data_verificacao)}</td>
					<td title="${tipoViatura}">${tipoViaturaText}</td>
					<td><strong>${placa}</strong></td>
					<td title="${primeiroProblema}">${problemaText}</td>
					<td>
						<span class="status-badge ${this.getStatusClassAvaria(avaria.status)}">
							${this.formatarStatusAvaria(avaria.status)}
						</span>
					</td>
					<td>
						${podeEditar ? `
							<button class="btn-action btn-edit" 
									onclick="frotaSystem.abrirModalEditarAvaria('${avaria.id}')" 
									title="Editar comunicação (12h)">
								✏️
							</button>
						` : '-'}
					</td>
				</tr>
			`;
		}).join('');
	}

	// FUNÇÃO MODIFICADA: Carregar página de Cadastro de Motorista
	async loadCadastroMotoristaPage(container) {
		// ADICIONAR: Recarregar dados mais recentes
		await this.carregarDadosIniciais();
		
		container.innerHTML = `
			<div class="page-content fade-in">
				<div class="form-section">
					<h2>👤 Cadastro de Motorista</h2>
					<form id="cadastroMotoristaForm">
						<div class="form-grid">
							<div class="form-row">
								<div class="form-group">
									<label for="motoristaNomeCompleto">Nome Completo</label>
									<input type="text" id="motoristaNomeCompleto" required placeholder="Digite o nome completo">
								</div>
								<div class="form-group">
									<label for="motoristaNomeGuerra">Nome de Guerra</label>
									<input type="text" id="motoristaNomeGuerra" required placeholder="Nome de guerra">
								</div>
							</div>

							<div class="form-row">
								<div class="form-group">
									<label for="motoristaGraduacao">Graduação</label>
									<select id="motoristaGraduacao" required>
										<option value="">Selecione a graduação...</option>
										<option value="CEL">Coronel</option>
										<option value="TEN CEL">Tenente-Coronel</option>
										<option value="MAJ">Major</option>
										<option value="CAP">Capitão</option>
										<option value="1º TEN">1º Tenente</option>
										<option value="2º TEN">2º Tenente</option>
										<option value="ASP">Aspirante</option>
										<option value="ST">Subtenente</option>
										<option value="1º SGT">1º Sargento</option>
										<option value="2º SGT">2º Sargento</option>
										<option value="3º SGT">3º Sargento</option>
										<option value="CB">Cabo</option>
										<option value="SD">Soldado</option>
									</select>
								</div>
								<div class="form-group">
									<label for="motoristaMatricula">Matrícula</label>
									<input type="text" id="motoristaMatricula" required placeholder="Número da matrícula">
								</div>
							</div>

							<div class="form-row">
								<div class="form-group">
									<label for="motoristaCodigoCondutor">Código do Condutor</label>
									<input type="text" id="motoristaCodigoCondutor" required placeholder="Código do condutor">
								</div>
								<div class="form-group">
									<label for="motoristaCPF">CPF</label>
									<input type="text" id="motoristaCPF" required placeholder="000.000.000-00" class="cpf-mask">
								</div>
							</div>

							<div class="form-row">
								<div class="form-group">
									<label for="motoristaTelefone">Número de Telefone</label>
									<input type="tel" id="motoristaTelefone" required placeholder="(81) 99999-9999" class="phone-mask">
								</div>
								<div class="form-group">
									<label for="motoristaEmail">E-mail</label>
									<input type="email" id="motoristaEmail" placeholder="email@exemplo.com">
								</div>
							</div>

							<div class="form-row">
								<div class="form-group">
									<label for="motoristaSenha">Senha Inicial</label>
									<input type="password" id="motoristaSenha" required placeholder="Senha para acesso ao sistema">
								</div>
								<div class="form-group">
									<label for="motoristaConfirmarSenha">Confirmar Senha</label>
									<input type="password" id="motoristaConfirmarSenha" required placeholder="Confirme a senha">
								</div>
							</div>

							<div class="form-row">
								<div class="form-group">
									<label for="motoristaStatus">Status</label>
									<select id="motoristaStatus" required>
										<option value="ATIVO">Ativo</option>
										<option value="INATIVO">Inativo</option>
										<option value="FERIAS">Férias</option>
										<option value="LICENCA">Licença</option>
									</select>
								</div>
								<div class="form-group">
									<label for="motoristaIsAdmin">Tipo de Acesso</label>
									<select id="motoristaIsAdmin" required>
										<option value="false">Motorista</option>
										<option value="true">Administrador</option>
									</select>
								</div>
							</div>
						</div>

						<div id="cadastroMotoristaError" class="error-message" style="display: none;"></div>
						<div id="cadastroMotoristaSuccess" class="success-message" style="display: none;"></div>
						
						<button type="submit" class="btn-primary">
							<span class="btn-icon">👤</span>
							Cadastrar Motorista
						</button>
					</form>
				</div>

				<div class="form-section">
					<h2>📋 Motoristas Cadastrados</h2>
					<div class="table-actions">
						<input type="text" id="filtroMotoristas" placeholder="Filtrar motoristas..." class="search-input">
					</div>
					<div class="table-container">
						<table class="data-table">
							<thead>
								<tr>
									<th>Motorista</th>
									<th>Matrícula</th>
									<th>Código Condutor</th>
									<th>Tipo</th>
									<th>Status</th>
									<th>Ações</th>
								</tr>
							</thead>
							<tbody id="listaMotoristas">
								${this.motoristas.map(motorista => {
									// Obter nome completo e nome de guerra
									const nomeCompleto = motorista.nome_completo || motorista.nomeCompleto || 'N/E';
									const nomeGuerra = motorista.nome_guerra || motorista.nomeGuerra || 'N/E';
									const graduacao = motorista.graduacao || '';
									const matricula = motorista.matricula || 'N/E';
									const codigoCondutor = motorista.codigo_condutor || motorista.codigoCondutor || 'N/E';
									const isAdmin = motorista.is_admin || motorista.isAdmin;
									const status = motorista.status || 'ATIVO';
									
									// Formatar a coluna do motorista com nome completo e graduação + nome de guerra
									const motoristaDisplay = `
										<div style="display: flex; flex-direction: column;">
											<strong style="font-size: 14px; color: #1e3c72; margin-bottom: 2px;">
												${nomeCompleto}
											</strong>
											<div style="font-size: 12px; color: #666; display: flex; align-items: center; gap: 4px;">
												${graduacao ? `<span style="font-weight: 500;">${graduacao}</span>` : ''}
												${nomeGuerra && nomeGuerra !== 'N/E' ? `<span>${nomeGuerra}</span>` : ''}
											</div>
										</div>
									`;
									
									return `
										<tr>
											<td>${motoristaDisplay}</td>
											<td>${matricula}</td>
											<td>${codigoCondutor}</td>
											<td><span class="status-badge ${isAdmin ? 'status-admin' : 'status-motorista'}">${isAdmin ? 'Administrador' : 'Motorista'}</span></td>
											<td><span class="status-badge ${status === 'ATIVO' ? 'status-ativo' : 'status-inativo'}">${status}</span></td>
											<td>
												<button class="btn-action btn-edit" onclick="frotaSystem.editarMotorista('${motorista.id}')" title="Editar motorista">✏️</button>
												<button class="btn-action btn-delete" onclick="frotaSystem.excluirMotorista('${motorista.id}')" title="Excluir motorista">🗑️</button>
											</td>
										</tr>
									`;
								}).join('')}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		`;

		// Configurar máscaras
		this.configurarMascaras();
		
		// Configurar formulário
		document.getElementById('cadastroMotoristaForm').addEventListener('submit', (e) => {
			e.preventDefault();
			this.registrarMotorista();
		});

		// Configurar filtro
		document.getElementById('filtroMotoristas').addEventListener('input', (e) => {
			this.filtrarMotoristas(e.target.value);
		});
	}

    configurarMascaras() {
        // Máscara para CPF
        const cpfInput = document.getElementById('motoristaCPF');
        if (cpfInput) {
            cpfInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length > 3) {
                    value = value.replace(/^(\d{3})(\d)/, '$1.$2');
                }
                if (value.length > 6) {
                    value = value.replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3');
                }
                if (value.length > 9) {
                    value = value.replace(/^(\d{3})\.(\d{3})\.(\d{3})(\d)/, '$1.$2.$3-$4');
                }
                e.target.value = value.substring(0, 14);
            });
        }

        // Máscara para telefone
        const telefoneInput = document.getElementById('motoristaTelefone');
        if (telefoneInput) {
            telefoneInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                
                // Formato: (81) 99999-9999
                if (value.length <= 11) {
                    if (value.length > 0) {
                        value = value.replace(/^(\d{0,2})/, '($1');
                    }
                    if (value.length > 3) {
                        value = value.replace(/^\((\d{2})(\d)/, '($1) $2');
                    }
                    if (value.length > 10) {
                        value = value.replace(/(\d{5})(\d)/, '$1-$2');
                    }
                }
                e.target.value = value.substring(0, 15);
            });
        }
    }

	async registrarMotorista() {
		console.log('🔍 [registrarMotorista] Iniciando...');
		
		const formData = {
			nome_completo: document.getElementById('motoristaNomeCompleto').value,
			nome_guerra: document.getElementById('motoristaNomeGuerra').value,
			graduacao: document.getElementById('motoristaGraduacao').value,
			matricula: document.getElementById('motoristaMatricula').value,
			codigo_condutor: document.getElementById('motoristaCodigoCondutor').value,
			cpf: document.getElementById('motoristaCPF').value,
			telefone: document.getElementById('motoristaTelefone').value,
			email: document.getElementById('motoristaEmail').value,
			senha: document.getElementById('motoristaSenha').value,
			confirmarSenha: document.getElementById('motoristaConfirmarSenha').value,
			status: document.getElementById('motoristaStatus').value,
			is_admin: document.getElementById('motoristaIsAdmin').value === 'true'
		};

		console.log('🔍 [registrarMotorista] Dados do formulário:', formData);

		// Validações
		if (formData.senha !== formData.confirmarSenha) {
			console.error('❌ [registrarMotorista] Senhas não coincidem');
			this.mostrarMensagem('cadastroMotoristaError', 'As senhas não coincidem.');
			return;
		}

		try {
			console.log('🔍 [registrarMotorista] Chamando DataService.createMotorista...');
			const result = await DataService.createMotorista(formData);
			console.log('✅ [registrarMotorista] Resposta recebida:', result);
			
			if (result.success) {
				this.mostrarMensagem('cadastroMotoristaSuccess', 'Motorista cadastrado com sucesso!');
				document.getElementById('cadastroMotoristaForm').reset();
				
				// Recarregar a lista
				await this.loadCadastroMotoristaPage(document.getElementById('contentArea'));
			} else {
				console.error('❌ [registrarMotorista] API retornou success=false:', result.message);
				this.mostrarMensagem('cadastroMotoristaError', result.message || 'Erro ao cadastrar motorista.');
			}
		} catch (error) {
			console.error('❌ [registrarMotorista] Erro capturado:', error);
			this.mostrarMensagem('cadastroMotoristaError', error.message || 'Erro ao cadastrar motorista. Tente novamente.');
		}
	}

    mostrarMensagem(elementId, mensagem) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = mensagem;
            element.style.display = 'block';
            setTimeout(() => {
                element.style.display = 'none';
            }, 5000);
        }
    }

    filtrarMotoristas(termo) {
        const linhas = document.querySelectorAll('#listaMotoristas tr');
        linhas.forEach(linha => {
            const texto = linha.textContent.toLowerCase();
            linha.style.display = texto.includes(termo.toLowerCase()) ? '' : 'none';
        });
    }

    // FUNÇÃO MODIFICADA: Editar motorista
    async editarMotorista(id) {
        const motorista = this.motoristas.find(m => m.id === id);
        if (!motorista) {
            alert('Motorista não encontrado!');
            return;
        }

        // Criar formulário de edição
        const formHTML = `
            <div class="page-content fade-in">
                <div class="form-section">
                    <h2>✏️ Editar Motorista - ${motorista.nome_guerra || motorista.nomeGuerra}</h2>
                    <form id="editarMotoristaForm">
                        <div class="form-grid">
                            <div class="form-row">
                                <div class="form-group">
                                    <label for="editarNomeCompleto">Nome Completo</label>
                                    <input type="text" id="editarNomeCompleto" value="${motorista.nome_completo || motorista.nomeCompleto}" required placeholder="Digite o nome completo">
                                </div>
                                <div class="form-group">
                                    <label for="editarNomeGuerra">Nome de Guerra</label>
                                    <input type="text" id="editarNomeGuerra" value="${motorista.nome_guerra || motorista.nomeGuerra}" required placeholder="Nome de guerra">
                                </div>
                            </div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="editarGraduacao">Graduação</label>
                                    <select id="editarGraduacao" required>
                                        <option value="">Selecione a graduação...</option>
                                        <option value="CEL" ${motorista.graduacao === 'CEL' ? 'selected' : ''}>Coronel</option>
                                        <option value="TEN CEL" ${motorista.graduacao === 'TEN CEL' ? 'selected' : ''}>Tenente-Coronel</option>
                                        <option value="MAJ" ${motorista.graduacao === 'MAJ' ? 'selected' : ''}>Major</option>
                                        <option value="CAP" ${motorista.graduacao === 'CAP' ? 'selected' : ''}>Capitão</option>
                                        <option value="1º TEN" ${motorista.graduacao === '1º TEN' ? 'selected' : ''}>1º Tenente</option>
                                        <option value="2º TEN" ${motorista.graduacao === '2º TEN' ? 'selected' : ''}>2º Tenente</option>
                                        <option value="ASP" ${motorista.graduacao === 'ASP' ? 'selected' : ''}>Aspirante</option>
                                        <option value="ST" ${motorista.graduacao === 'ST' ? 'selected' : ''}>Subtenente</option>
                                        <option value="1º SGT" ${motorista.graduacao === '1º SGT' ? 'selected' : ''}>1º Sargento</option>
                                        <option value="2º SGT" ${motorista.graduacao === '2º SGT' ? 'selected' : ''}>2º Sargento</option>
                                        <option value="3º SGT" ${motorista.graduacao === '3º SGT' ? 'selected' : ''}>3º Sargento</option>
                                        <option value="CB" ${motorista.graduacao === 'CB' ? 'selected' : ''}>Cabo</option>
                                        <option value="SD" ${motorista.graduacao === 'SD' ? 'selected' : ''}>Soldado</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label for="editarMatricula">Matrícula</label>
                                    <input type="text" id="editarMatricula" value="${motorista.matricula}" required readonly class="readonly-field">
                                </div>
                            </div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="editarCodigoCondutor">Código do Condutor</label>
                                    <input type="text" id="editarCodigoCondutor" value="${motorista.codigo_condutor || motorista.codigoCondutor}" required placeholder="Código do condutor">
                                </div>
                                <div class="form-group">
                                    <label for="editarCPF">CPF</label>
                                    <input type="text" id="editarCPF" value="${motorista.cpf}" required placeholder="000.000.000-00" class="cpf-mask">
                                </div>
                            </div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="editarTelefone">Número de Telefone</label>
                                    <input type="tel" id="editarTelefone" value="${motorista.telefone}" required placeholder="(81) 99999-9999" class="phone-mask">
                                </div>
                                <div class="form-group">
                                    <label for="editarEmail">E-mail</label>
                                    <input type="email" id="editarEmail" value="${motorista.email || ''}" placeholder="email@exemplo.com">
                                </div>
                            </div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="editarStatus">Status</label>
                                    <select id="editarStatus" required>
                                        <option value="ATIVO" ${motorista.status === 'ATIVO' ? 'selected' : ''}>Ativo</option>
                                        <option value="INATIVO" ${motorista.status === 'INATIVO' ? 'selected' : ''}>Inativo</option>
                                        <option value="FERIAS" ${motorista.status === 'FERIAS' ? 'selected' : ''}>Férias</option>
                                        <option value="LICENCA" ${motorista.status === 'LICENCA' ? 'selected' : ''}>Licença</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label for="editarIsAdmin">Tipo de Acesso</label>
                                    <select id="editarIsAdmin" required>
                                        <option value="false" ${!motorista.is_admin && !motorista.isAdmin ? 'selected' : ''}>Motorista</option>
                                        <option value="true" ${motorista.is_admin || motorista.isAdmin ? 'selected' : ''}>Administrador</option>
                                    </select>
                                </div>
                            </div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="editarSenha">Nova Senha (opcional)</label>
                                    <input type="password" id="editarSenha" placeholder="Deixe em branco para manter a senha atual">
                                </div>
                                <div class="form-group">
                                    <label for="editarConfirmarSenha">Confirmar Nova Senha</label>
                                    <input type="password" id="editarConfirmarSenha" placeholder="Confirme a nova senha">
                                </div>
                            </div>

                            <div class="form-row">
                                <div class="form-group full-width">
                                    <div class="info-card">
                                        <p><strong>Observação:</strong> A matrícula não pode ser alterada. Para alterar a senha, preencha ambos os campos acima.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div id="editarMotoristaError" class="error-message" style="display: none;"></div>
                        <div id="editarMotoristaSuccess" class="success-message" style="display: none;"></div>
                        
                        <div style="display: flex; gap: 1rem;">
                            <button type="submit" class="btn-primary">
                                <span class="btn-icon">💾</span>
                                Salvar Alterações
                            </button>
                            <button type="button" class="btn-secondary" onclick="frotaSystem.loadCadastroMotoristaPage(document.getElementById('contentArea'))">
                                <span class="btn-icon">↩️</span>
                                Voltar
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `;

        document.getElementById('contentArea').innerHTML = formHTML;

        // Configurar máscaras no formulário de edição
        this.configurarMascarasEdicao();

        // Configurar envio do formulário de edição
        document.getElementById('editarMotoristaForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.salvarEdicaoMotorista(id);
        });
    }

    configurarMascarasEdicao() {
        // Máscara para CPF
        const cpfInput = document.getElementById('editarCPF');
        if (cpfInput) {
            cpfInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length > 3) {
                    value = value.replace(/^(\d{3})(\d)/, '$1.$2');
                }
                if (value.length > 6) {
                    value = value.replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3');
                }
                if (value.length > 9) {
                    value = value.replace(/^(\d{3})\.(\d{3})\.(\d{3})(\d)/, '$1.$2.$3-$4');
                }
                e.target.value = value.substring(0, 14);
            });
        }

        // Máscara para telefone
        const telefoneInput = document.getElementById('editarTelefone');
        if (telefoneInput) {
            telefoneInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                
                // Formato: (81) 99999-9999
                if (value.length <= 11) {
                    if (value.length > 0) {
                        value = value.replace(/^(\d{0,2})/, '($1');
                    }
                    if (value.length > 3) {
                        value = value.replace(/^\((\d{2})(\d)/, '($1) $2');
                    }
                    if (value.length > 10) {
                        value = value.replace(/(\d{5})(\d)/, '$1-$2');
                    }
                }
                e.target.value = value.substring(0, 15);
            });
        }
    }

    // FUNÇÃO MODIFICADA: Salvar edição do motorista
    async salvarEdicaoMotorista(id) {
        const motoristaIndex = this.motoristas.findIndex(m => m.id === id);
        if (motoristaIndex === -1) {
            this.mostrarMensagem('editarMotoristaError', 'Motorista não encontrado!');
            return;
        }

        const formData = {
            nome_completo: document.getElementById('editarNomeCompleto').value,
            nome_guerra: document.getElementById('editarNomeGuerra').value,
            graduacao: document.getElementById('editarGraduacao').value,
            matricula: document.getElementById('editarMatricula').value,
            codigo_condutor: document.getElementById('editarCodigoCondutor').value,
            cpf: document.getElementById('editarCPF').value,
            telefone: document.getElementById('editarTelefone').value,
            email: document.getElementById('editarEmail').value,
            novaSenha: document.getElementById('editarSenha').value,
            confirmarSenha: document.getElementById('editarConfirmarSenha').value,
            status: document.getElementById('editarStatus').value,
            is_admin: document.getElementById('editarIsAdmin').value === 'true'
        };

        // Validações
        if (formData.novaSenha && formData.novaSenha !== formData.confirmarSenha) {
            this.mostrarMensagem('editarMotoristaError', 'As senhas não coincidem.');
            return;
        }

        if (formData.cpf.length !== 14) {
            this.mostrarMensagem('editarMotoristaError', 'CPF inválido.');
            return;
        }

        try {
            // Verificar se o CPF já existe em outro motorista
            const motoristasExistentes = await DataService.getMotoristas();
            const cpfExistente = motoristasExistentes.find(m => m.cpf === formData.cpf && m.id !== id);
            if (cpfExistente) {
                this.mostrarMensagem('editarMotoristaError', 'CPF já cadastrado em outro motorista.');
                return;
            }

            // Preparar dados para atualização
            const dadosAtualizacao = {
                nome_completo: formData.nome_completo,
                nome_guerra: formData.nome_guerra,
                graduacao: formData.graduacao,
                codigo_condutor: formData.codigo_condutor,
                cpf: formData.cpf,
                telefone: formData.telefone,
                email: formData.email,
                status: formData.status,
                is_admin: formData.is_admin
            };

            // Adicionar senha se fornecida
            if (formData.novaSenha) {
                dadosAtualizacao.senha = formData.novaSenha;
            }

            // Atualizar no SQLite
            await DataService.updateMotorista(id, dadosAtualizacao);

            // Atualizar localmente
            this.motoristas[motoristaIndex] = {
                ...this.motoristas[motoristaIndex],
                ...dadosAtualizacao
            };
            
            this.mostrarMensagem('editarMotoristaSuccess', 'Motorista atualizado com sucesso!');
            
            // Voltar para a lista após 2 segundos
            setTimeout(() => {
                this.loadCadastroMotoristaPage(document.getElementById('contentArea'));
            }, 2000);
        } catch (error) {
            console.error('Erro ao atualizar motorista:', error);
            this.mostrarMensagem('editarMotoristaError', 'Erro ao atualizar motorista. Tente novamente.');
        }
    }

    // FUNÇÃO MODIFICADA: Excluir motorista
    async excluirMotorista(id) {
        if (confirm('Tem certeza que deseja excluir este motorista?')) {
            try {
                // Excluir do SQLite
                await DataService.deleteMotorista(id);
                
                // Atualizar localmente
                this.motoristas = this.motoristas.filter(m => m.id !== id);
                
                this.loadCadastroMotoristaPage(document.getElementById('contentArea'));
            } catch (error) {
                console.error('Erro ao excluir motorista:', error);
                alert('Erro ao excluir motorista. Tente novamente.');
            }
        }
    }

    // FUNÇÃO MODIFICADA: Carregar página de Cadastro de Viatura
    async loadCadastroViaturaPage(container) {
        // ADICIONAR: Recarregar dados mais recentes
        await this.carregarDadosIniciais();
        
        container.innerHTML = `
            <div class="page-content fade-in">
                <div class="form-section">
                    <h2>🚗 Cadastro de Viatura</h2>
                    <form id="cadastroViaturaForm">
                        <div class="form-grid">
                            <div class="form-row">
                                <div class="form-group">
                                    <label for="viaturaPatrimonio">Patrimônio</label>
                                    <input type="text" id="viaturaPatrimonio" required placeholder="Número do patrimônio">
                                </div>
                                <div class="form-group">
                                    <label for="viaturaPlaca">Placa</label>
                                    <input type="text" id="viaturaPlaca" required placeholder="ABC-1234" class="placa-mask">
                                </div>
                            </div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="viaturaTipo">Tipo de Viatura</label>
                                    <select id="viaturaTipo" required>
                                        <option value="">Selecione o tipo...</option>
                                        <option value="SEDAN">Sedan</option>
                                        <option value="HATCH">Hatch</option>
                                        <option value="SUV">SUV</option>
                                        <option value="PICKUP">Pickup</option>
                                        <option value="MOTO">Moto</option>
                                        <option value="CAMINHAO">Caminhão</option>
                                        <option value="ONIBUS">Ônibus</option>
                                        <option value="BLINDADO">Viatura Blindada</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label for="viaturaModelo">Modelo</label>
                                    <input type="text" id="viaturaModelo" required placeholder="Ex: XR300, Parati, Fox, Amarok...">
                                </div>
                            </div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="viaturaAno">Ano</label>
                                    <input type="number" id="viaturaAno" required min="1990" max="2030" placeholder="2024">
                                </div>
                                <div class="form-group">
                                    <label for="viaturaCor">Cor</label>
                                    <input type="text" id="viaturaCor" required placeholder="Cor da viatura">
                                </div>
                            </div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="viaturaLocadora">Locadora</label>
                                    <input type="text" id="viaturaLocadora" required placeholder="Nome da locadora">
                                </div>
                                <div class="form-group">
                                    <label for="viaturaNumeroCartao">Número do Cartão</label>
                                    <input type="text" id="viaturaNumeroCartao" required placeholder="Número do cartão de abastecimento">
                                </div>
                            </div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="viaturaCombustivel">Tipo de Combustível</label>
                                    <select id="viaturaCombustivel" required>
                                        <option value="">Selecione...</option>
                                        <option value="GASOLINA">Gasolina</option>
                                        <option value="GASOLINA_ADITIVADA">Gasolina Aditivada</option>
                                        <option value="ETANOL">Etanol</option>
                                        <option value="DIESEL">Diesel</option>
                                        <option value="DIESEL_S10">Diesel S10</option>
                                        <option value="FLEX">Flex</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label for="viaturaSaldo">Saldo Inicial (R$)</label>
                                    <input type="number" id="viaturaSaldo" step="0.01" required min="0" placeholder="0.00">
                                </div>
                            </div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="viaturaStatus">Status</label>
                                    <select id="viaturaStatus" required>
                                        <option value="ATIVA">Ativa</option>
                                        <option value="INATIVA">Inativa</option>
										${/*
                                        <option value="MANUTENCAO">Em Manutenção</option>
                                        <option value="RESERVA">Reserva</option>
										*/ ''}
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label for="viaturaKmAtual">KM Atual</label>
                                    <input type="number" id="viaturaKmAtual" required min="0" step="1" placeholder="Quilometragem atual">
                                </div>
                            </div>

                            <div class="form-row">
                                <div class="form-group full-width">
                                    <label for="viaturaObservacoes">Observações</label>
                                    <textarea id="viaturaObservacoes" placeholder="Observações sobre a viatura..."></textarea>
                                </div>
                            </div>
                        </div>

                        <div id="cadastroViaturaError" class="error-message" style="display: none;"></div>
                        <div id="cadastroViaturaSuccess" class="success-message" style="display: none;"></div>
                        
                        <button type="submit" class="btn-primary">
                            <span class="btn-icon">🚗</span>
                            Cadastrar Viatura
                        </button>
                    </form>
                </div>

                <div class="form-section">
                    <h2>📋 Viaturas Cadastradas</h2>
                    <div class="table-actions">
                        <input type="text" id="filtroViaturas" placeholder="Filtrar viaturas..." class="search-input">
                        <select id="filtroStatusViatura" class="filter-select">
                            <option value="">Todos os status</option>
                            <option value="ATIVA">Ativas</option>
                            <option value="INATIVA">Inativas</option>
                            <option value="MANUTENCAO">Em Manutenção</option>
                        </select>
                    </div>
                    <div class="table-container">
						<table class="data-table">
							<thead>
								<tr>
									<th>Patrimônio</th>
									<th>Placa</th>
									<th>Modelo</th>
									<th>Saldo Atual (R$)</th>
									<th>Saldo Base (R$)</th> <!-- NOVA COLUNA -->
									<th>KM Atual</th>
									<th>Status</th>
									<th>Ações</th>
								</tr>
							</thead>
							<tbody id="listaViaturas">
								${this.viaturas.map(viatura => `
									<tr>
										<td>${viatura.patrimonio}</td>
										<td>${viatura.placa}</td>
										<td>${viatura.modelo}</td>
										<td style="font-weight: ${viatura.saldo < (viatura.saldo_original || viatura.saldo || 3000) ? 'bold; color: #dc2626;' : 'normal;'}">
											R$ ${(viatura.saldo || 0).toFixed(2)}
											${viatura.saldo < (viatura.saldo_original || viatura.saldo || 3000) ? ' ⚠️' : ''}
										</td>
										<td style="font-weight: bold; color: #1e3c72;">
											R$ ${(viatura.saldo_original || viatura.saldo || 3000).toFixed(2)}
										</td>
										<td>${viatura.km_atual || viatura.kmAtual}</td>
										<td><span class="status-badge ${viatura.status === 'ATIVA' ? 'status-ativo' : viatura.status === 'MANUTENCAO' ? 'status-manutencao' : 'status-inativo'}">${viatura.status}</span></td>
										<td>
											<button class="btn-action btn-edit" onclick="frotaSystem.editarViatura('${viatura.id}')">Editar</button>
											<button class="btn-action btn-delete" onclick="frotaSystem.excluirViatura('${viatura.id}')">Excluir</button>
										</td>
									</tr>
								`).join('')}
							</tbody>
						</table>
                    </div>
                </div>
            </div>
        `;

        // Configurar máscara de placa
        const placaInput = document.getElementById('viaturaPlaca');
        if (placaInput) {
            placaInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
                if (value.length > 3) {
                    value = value.substring(0, 3) + '-' + value.substring(3);
                }
                e.target.value = value.substring(0, 8);
            });
        }

        // Configurar formulário
        document.getElementById('cadastroViaturaForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.registrarViatura();
        });

        // Configurar filtros
        document.getElementById('filtroViaturas').addEventListener('input', (e) => {
            this.filtrarViaturas(e.target.value);
        });

        document.getElementById('filtroStatusViatura').addEventListener('change', (e) => {
            this.filtrarViaturasPorStatus(e.target.value);
        });
    }

	// FUNÇÃO MODIFICADA: Registrar viatura
	async registrarViatura() {
		const formData = {
			patrimonio: document.getElementById('viaturaPatrimonio').value,
			placa: document.getElementById('viaturaPlaca').value,
			tipo: document.getElementById('viaturaTipo').value,
			modelo: document.getElementById('viaturaModelo').value,
			ano: document.getElementById('viaturaAno').value,
			cor: document.getElementById('viaturaCor').value,
			locadora: document.getElementById('viaturaLocadora').value,
			numero_cartao: document.getElementById('viaturaNumeroCartao').value,
			combustivel: document.getElementById('viaturaCombustivel').value,
			saldo: parseFloat(document.getElementById('viaturaSaldo').value),
			saldo_original: parseFloat(document.getElementById('viaturaSaldo').value), // VALOR BASE
			status: document.getElementById('viaturaStatus').value,
			km_atual: parseInt(document.getElementById('viaturaKmAtual').value),
			observacoes: document.getElementById('viaturaObservacoes').value
		};

		try {
			// Verificar se patrimônio já existe
			const viaturasExistentes = await DataService.getViaturas();
			if (viaturasExistentes.find(v => v.patrimonio === formData.patrimonio)) {
				this.mostrarMensagem('cadastroViaturaError', 'Já existe uma viatura com este patrimônio.');
				return;
			}

			// Verificar se placa já existe
			if (viaturasExistentes.find(v => v.placa === formData.placa)) {
				this.mostrarMensagem('cadastroViaturaError', 'Já existe uma viatura com esta placa.');
				return;
			}

			// Salvar no SQLite
			const result = await DataService.createViatura(formData);
			
			if (result.success) {
				// Atualizar localmente
				formData.id = result.id;
				this.viaturas.push(formData);

				this.mostrarMensagem('cadastroViaturaSuccess', 
					`Viatura cadastrada com sucesso!\nSaldo base definido em: R$ ${formData.saldo_original.toFixed(2)}`);
				document.getElementById('cadastroViaturaForm').reset();
				
				// Recarregar a lista
				await this.loadCadastroViaturaPage(document.getElementById('contentArea'));
			}
		} catch (error) {
			console.error('Erro ao cadastrar viatura:', error);
			this.mostrarMensagem('cadastroViaturaError', 'Erro ao cadastrar viatura. Tente novamente.');
		}
	}
	
	// FUNÇÃO: Migrar viaturas existentes para o novo sistema de saldo base
	async migrarViaturasExistente() {
		try {
			console.log('🔍 Iniciando migração de viaturas existentes...');
			let viaturasMigradas = 0;
			
			const logsMigracao = [];
			
			for (const viatura of this.viaturas) {
				// Se a viatura não tem saldo_original definido, usar o saldo atual
				if (viatura.saldo_original === undefined || viatura.saldo_original === null) {
					const saldoOriginal = viatura.saldo || 3000.00;
					
					console.log(`🔍 Migrando viatura ${viatura.patrimonio} - Saldo original: R$ ${saldoOriginal.toFixed(2)}`);
					
					try {
						await DataService.updateViaturaSaldoBase(viatura.id, saldoOriginal);
						
						// Atualizar localmente
						viatura.saldo_original = saldoOriginal;
						viaturasMigradas++;
						
						logsMigracao.push({
							patrimonio: viatura.patrimonio,
							placa: viatura.placa,
							saldo_original: saldoOriginal,
							status: 'sucesso',
							data: new Date().toISOString()
						});
						
					} catch (error) {
						console.error(`❌ Erro ao migrar viatura ${viatura.patrimonio}:`, error);
						
						logsMigracao.push({
							patrimonio: viatura.patrimonio,
							placa: viatura.placa,
							status: 'erro',
							erro: error.message,
							data: new Date().toISOString()
						});
					}
					
					// Pequena pausa
					await new Promise(resolve => setTimeout(resolve, 100));
				}
			}
			
			// Salvar log da migração
			localStorage.setItem('pm_log_migracao', JSON.stringify({
				data: new Date().toISOString(),
				total_viaturas: this.viaturas.length,
				viaturas_migradas: viaturasMigradas,
				detalhes: logsMigracao
			}));
			
			// Recarregar dados atualizados
			await this.carregarDadosIniciais();
			
			console.log(`✅ Migração de viaturas concluída! ${viaturasMigradas} viaturas migradas.`);
			
			return {
				sucesso: true,
				viaturasMigradas,
				totalViaturas: this.viaturas.length
			};
			
		} catch (error) {
			console.error('❌ Erro na migração de viaturas:', error);
			throw error;
		}
	}

// FUNÇÃO: Verificar reset mensal do saldo - SÓ NO DIA 1 DO MÊS
async verificarResetMensal() {
    // Usar data atual do sistema local
    const hojeSistema = new Date();
    const diaAtual = hojeSistema.getDate();
    const mesAtual = hojeSistema.getMonth();
    const anoAtual = hojeSistema.getFullYear();
    
    console.log(`🔍 [verificarResetMensal] Data do sistema: ${hojeSistema.toLocaleDateString('pt-BR')} - Dia: ${diaAtual}`);
    
    // Guardar histórico dos resets para debug
    const historicoResets = JSON.parse(localStorage.getItem('pm_historico_resets') || '[]');
    
    // Verificar se já resetou hoje
    const resetHoje = historicoResets.some(reset => {
        const resetDate = new Date(reset.data);
        return resetDate.getDate() === diaAtual && 
               resetDate.getMonth() === mesAtual && 
               resetDate.getFullYear() === anoAtual;
    });
    
    if (resetHoje) {
        console.log('✅ Reset já realizado hoje. Pulando...');
        return;
    }
    
    // Só executar reset se for dia 1 do mês
    if (diaAtual !== 1) {
        console.log('⏳ Não é dia 1 do mês. Reset agendado para o próximo dia 1.');
        return;
    }
    
    // Verificar último reset registrado
    const ultimoReset = localStorage.getItem('pm_ultimo_reset_saldo');
    
    if (ultimoReset) {
        const dataUltimoReset = new Date(ultimoReset);
        const diaUltimoReset = dataUltimoReset.getDate();
        const mesUltimoReset = dataUltimoReset.getMonth();
        const anoUltimoReset = dataUltimoReset.getFullYear();
        
        console.log(`🔍 Último reset: ${dataUltimoReset.toLocaleDateString('pt-BR')}`);
        
        // Se já resetou no dia 1 deste mês, não resetar novamente
        if (diaUltimoReset === 1 && mesUltimoReset === mesAtual && anoUltimoReset === anoAtual) {
            console.log('✅ Reset já realizado neste mês. Pulando...');
            return;
        }
    }
    
    try {
        console.log('🔄 Executando reset mensal de saldos (dia 1)...');
        
        // Verificar se precisa migrar viaturas existentes
        const precisaMigrar = this.viaturas.some(v => v.saldo_original === undefined || v.saldo_original === null);
        if (precisaMigrar) {
            console.log('⚠️ Detectadas viaturas sem saldo_original, executando migração...');
            await this.migrarViaturasExistente();
        }
        
        // Executar reset com confirmação
        const confirmar = await this.confirmarResetMensal();
        if (confirmar) {
            await this.resetarSaldosMensais();
            
            // Registrar data do reset usando data do sistema
            const dataReset = hojeSistema.toISOString();
            localStorage.setItem('pm_ultimo_reset_saldo', dataReset);
            
            // Registrar no histórico
            historicoResets.push({
                data: dataReset,
                viaturas: this.viaturas.filter(v => v.status === 'ATIVA').length,
                tipo: 'mensal',
                hora_sistema: hojeSistema.toLocaleTimeString('pt-BR')
            });
            
            // Manter apenas os últimos 6 meses no histórico
            if (historicoResets.length > 6) {
                historicoResets.shift();
            }
            
            localStorage.setItem('pm_historico_resets', JSON.stringify(historicoResets));
            
            console.log('✅ Reset mensal concluído e registrado!');
            
            // Mostrar notificação para o usuário
            this.mostrarNotificacaoReset();
        } else {
            console.log('❌ Reset cancelado pelo usuário.');
        }
        
    } catch (error) {
        console.error('❌ Erro ao executar reset mensal:', error);
        
        // Não remover a data do último reset em caso de erro
        // Isso evita múltiplas tentativas no mesmo dia
    }
}

// FUNÇÃO AUXILIAR: Confirmar reset mensal
async confirmarResetMensal() {
    return new Promise((resolve) => {
        // Para ambiente de produção, pode retornar true automaticamente
        // Para ambiente de desenvolvimento/teste, pedir confirmação
        
        const user = auth.getCurrentUser();
        const isAdmin = user && user.isAdmin;
        
        if (!isAdmin) {
            // Se não for admin, não pedir confirmação (sistema automático)
            resolve(true);
            return;
        }
        
        // Para admin, mostrar confirmação detalhada
        const viaturasAtivas = this.viaturas.filter(v => v.status === 'ATIVA').length;
        const resumoViaturas = this.viaturas
            .filter(v => v.status === 'ATIVA')
            .map(v => `${v.patrimonio} (${v.placa}): R$ ${(v.saldo_original || v.saldo || 3000).toFixed(2)}`)
            .join('\n');
        
        const mensagem = `DIA 1 - RESET MENSAL DE SALDOS\n\n` +
                        `Data: ${new Date().toLocaleDateString('pt-BR')}\n` +
                        `Viaturas ativas: ${viaturasAtivas}\n\n` +
                        `RESET para valores base:\n${resumoViaturas}\n\n` +
                        `Deseja prosseguir com o reset mensal?`;
        
        const confirmar = confirm(mensagem);
        resolve(confirmar);
    });
}

	// FUNÇÃO AUXILIAR: Mostrar notificação do reset
	mostrarNotificacaoReset() {
		const viaturasResetadas = this.viaturas.filter(v => v.status === 'ATIVA').length;
		
		// Criar notificação estilizada
		const notification = document.createElement('div');
		notification.style.cssText = `
			position: fixed;
			top: 20px;
			right: 20px;
			background: linear-gradient(135deg, #1e3c72, #2a5298);
			color: white;
			padding: 15px 20px;
			border-radius: 8px;
			box-shadow: 0 4px 12px rgba(0,0,0,0.15);
			z-index: 9999;
			max-width: 400px;
			border-left: 4px solid #4ade80;
			animation: slideIn 0.3s ease-out;
		`;
		
		notification.innerHTML = `
			<div style="display: flex; align-items: center; gap: 10px;">
				<div style="font-size: 24px;">✅</div>
				<div>
					<strong style="font-size: 14px;">RESET MENSAL CONCLUÍDO</strong>
					<div style="font-size: 12px; margin-top: 5px; opacity: 0.9;">
						${viaturasResetadas} viaturas tiveram seus saldos restaurados para os valores base.
					</div>
					<div style="font-size: 11px; margin-top: 8px; opacity: 0.7;">
						Data: ${new Date().toLocaleDateString('pt-BR')}
					</div>
				</div>
			</div>
			<style>
				@keyframes slideIn {
					from { transform: translateX(100%); opacity: 0; }
					to { transform: translateX(0); opacity: 1; }
				}
			</style>
		`;
		
		document.body.appendChild(notification);
		
		// Remover após 5 segundos
		setTimeout(() => {
			notification.style.animation = 'slideOut 0.3s ease-out';
			setTimeout(() => {
				if (notification.parentNode) {
					notification.parentNode.removeChild(notification);
				}
			}, 300);
		}, 5000);
	}

	// FUNÇÃO: Resetar saldos para o valor base de cada viatura - SÓ DIA 1
	async resetarSaldosMensais() {
		console.log('🔄 Iniciando reset mensal de saldos (dia 1)...');
		
		try {
			let viaturasResetadas = 0;
			let viaturasComErro = 0;
			const resultados = [];
			
			// Criar log detalhado do reset
			const logReset = {
				data: new Date().toISOString(),
				viaturas: []
			};
			
			// Atualizar saldo de todas as viaturas ativas para seu valor base
			for (const viatura of this.viaturas) {
				if (viatura.status === 'ATIVA' || viatura.status === 'ATIVA') {
					try {
						// Usar saldo_original se existir, senão usar saldo atual ou 3000 como fallback
						const saldoBase = viatura.saldo_original !== undefined && viatura.saldo_original !== null 
							? parseFloat(viatura.saldo_original)
							: (viatura.saldo || 3000.00);
						
						const saldoAtual = viatura.saldo || 0;
						
						console.log(`🔄 Resetando viatura ${viatura.patrimonio} - ${viatura.placa}: ` +
								  `R$ ${saldoAtual.toFixed(2)} → R$ ${saldoBase.toFixed(2)}`);
						
						// Registrar antes do reset
						logReset.viaturas.push({
							patrimonio: viatura.patrimonio,
							placa: viatura.placa,
							saldo_antes: saldoAtual,
							saldo_depois: saldoBase,
							saldo_base: saldoBase,
							status: 'pendente'
						});
						
						// Atualizar APENAS o saldo atual, mantendo saldo_original
						await DataService.updateViaturaSaldoApenas(viatura.id, saldoBase);
						
						// Atualizar localmente
						viatura.saldo = saldoBase;
						viaturasResetadas++;
						
						// Atualizar status no log
						const viaturaLog = logReset.viaturas[logReset.viaturas.length - 1];
						viaturaLog.status = 'sucesso';
						viaturaLog.timestamp = new Date().toISOString();
						
						resultados.push({
							viatura: `${viatura.patrimonio} - ${viatura.placa}`,
							status: '✅ Sucesso',
							mensagem: `Saldo restaurado: R$ ${saldoBase.toFixed(2)}`
						});
						
					} catch (error) {
						console.error(`❌ Erro ao resetar viatura ${viatura.patrimonio}:`, error);
						viaturasComErro++;
						
						resultados.push({
							viatura: `${viatura.patrimonio} - ${viatura.placa}`,
							status: '❌ Erro',
							mensagem: error.message || 'Erro desconhecido'
						});
						
						// Atualizar status no log
						const viaturaLog = logReset.viaturas[logReset.viaturas.length - 1];
						if (viaturaLog) {
							viaturaLog.status = 'erro';
							viaturaLog.erro = error.message;
							viaturaLog.timestamp = new Date().toISOString();
						}
					}
					
					// Pequena pausa para não sobrecarregar o servidor
					await new Promise(resolve => setTimeout(resolve, 100));
				}
			}
			
			// Salvar log do reset
			const logsAnteriores = JSON.parse(localStorage.getItem('pm_logs_reset') || '[]');
			logsAnteriores.push(logReset);
			
			// Manter apenas os últimos 12 meses de logs
			if (logsAnteriores.length > 12) {
				logsAnteriores.shift();
			}
			
			localStorage.setItem('pm_logs_reset', JSON.stringify(logsAnteriores));
			
			// Recarregar dados atualizados
			await this.carregarDadosIniciais();
			
			// Mostrar resumo do reset
			console.log(`✅ Reset mensal concluído!`);
			console.log(`   • Viaturas resetadas: ${viaturasResetadas}`);
			console.log(`   • Viaturas com erro: ${viaturasComErro}`);
			console.log(`   • Data: ${new Date().toLocaleDateString('pt-BR')}`);
			
			// Retornar resultados para possível uso
			return {
				sucesso: true,
				viaturasResetadas,
				viaturasComErro,
				data: new Date().toISOString(),
				resultados
			};
			
		} catch (error) {
			console.error('❌ Erro ao resetar saldos:', error);
			
			// Salvar log de erro
			const erroLog = {
				data: new Date().toISOString(),
				erro: error.message,
				stack: error.stack
			};
			
			const logsErro = JSON.parse(localStorage.getItem('pm_logs_erro_reset') || '[]');
			logsErro.push(erroLog);
			localStorage.setItem('pm_logs_erro_reset', JSON.stringify(logsErro));
			
			throw error;
		}
	}

    filtrarViaturas(termo) {
        const linhas = document.querySelectorAll('#listaViaturas tr');
        linhas.forEach(linha => {
            const texto = linha.textContent.toLowerCase();
            linha.style.display = texto.includes(termo.toLowerCase()) ? '' : 'none';
        });
    }

    filtrarViaturasPorStatus(status) {
        const linhas = document.querySelectorAll('#listaViaturas tr');
        linhas.forEach(linha => {
            if (!status) {
                linha.style.display = '';
                return;
            }
            const statusLinha = linha.querySelector('.status-badge').textContent;
            linha.style.display = statusLinha.includes(status) ? '' : 'none';
        });
    }
	
	// FUNÇÃO: Verificar status do reset mensal (para debugging)
	verificarStatusReset() {
		const hoje = new Date();
		const diaAtual = hoje.getDate();
		const mesAtual = hoje.getMonth();
		const anoAtual = hoje.getFullYear();
		
		const ultimoReset = localStorage.getItem('pm_ultimo_reset_saldo');
		const historicoResets = JSON.parse(localStorage.getItem('pm_historico_resets') || '[]');
		const logsReset = JSON.parse(localStorage.getItem('pm_logs_reset') || '[]');
		
		console.log('=== STATUS DO RESET MENSAL ===');
		console.log(`Data atual: ${hoje.toLocaleDateString('pt-BR')}`);
		console.log(`Dia do mês: ${diaAtual}`);
		console.log(`É dia 1? ${diaAtual === 1 ? '✅ SIM' : '❌ NÃO'}`);
		console.log(`Último reset: ${ultimoReset ? new Date(ultimoReset).toLocaleString('pt-BR') : 'Nunca'}`);
		console.log(`Resets no histórico: ${historicoResets.length}`);
		console.log(`Logs salvos: ${logsReset.length}`);
		console.log(`Viaturas ativas: ${this.viaturas.filter(v => v.status === 'ATIVA').length}`);
		console.log(`Viaturas com saldo_original: ${this.viaturas.filter(v => v.saldo_original !== undefined && v.saldo_original !== null).length}`);
		console.log('=============================');
		
		// Retornar objeto com informações
		return {
			dataAtual: hoje.toISOString(),
			diaAtual,
			isDia1: diaAtual === 1,
			ultimoReset,
			historicoResets,
			totalLogs: logsReset.length,
			viaturasAtivas: this.viaturas.filter(v => v.status === 'ATIVA').length,
			viaturasComSaldoOriginal: this.viaturas.filter(v => v.saldo_original !== undefined && v.saldo_original !== null).length
		};
	}

	// FUNÇÃO: Forçar reset manual (apenas para admin)
	async forcarResetManual() {
		const user = auth.getCurrentUser();
		if (!user || !user.isAdmin) {
			alert('Apenas administradores podem forçar reset manual.');
			return;
		}
		
		const confirmar = confirm(`ATENÇÃO: RESET MANUAL\n\n` +
								`Esta ação irá resetar TODAS as viaturas ativas para seus valores base.\n\n` +
								`Data: ${new Date().toLocaleDateString('pt-BR')}\n` +
								`Viaturas: ${this.viaturas.filter(v => v.status === 'ATIVA').length}\n\n` +
								`Deseja continuar?`);
		
		if (!confirmar) return;
		
		try {
			const resultado = await this.resetarSaldosMensais();
			
			// Registrar como reset manual
			const historicoResets = JSON.parse(localStorage.getItem('pm_historico_resets') || '[]');
			historicoResets.push({
				data: new Date().toISOString(),
				viaturas: this.viaturas.filter(v => v.status === 'ATIVA').length,
				tipo: 'manual',
				usuario: user.nome_guerra || user.nomeGuerra
			});
			
			localStorage.setItem('pm_historico_resets', JSON.stringify(historicoResets));
			localStorage.setItem('pm_ultimo_reset_saldo', new Date().toISOString());
			
			alert(`✅ Reset manual concluído com sucesso!\n\n` +
				  `Viaturas resetadas: ${resultado.viaturasResetadas}\n` +
				  `Data: ${new Date().toLocaleDateString('pt-BR')}`);
			
		} catch (error) {
			console.error('❌ Erro no reset manual:', error);
			alert('❌ Erro ao executar reset manual: ' + error.message);
		}
	}
	
	// FUNÇÃO MODIFICADA: Editar viatura - COM GERENCIAMENTO DE SALDO BASE
	async editarViatura(id) {
		const viatura = this.viaturas.find(v => v.id === id);
		if (!viatura) {
			alert('Viatura não encontrada!');
			return;
		}

		// Criar formulário de edição COMPLETO
		const formHTML = `
			<div class="page-content fade-in">
				<div class="form-section">
					<h2>✏️ Editar Viatura - ${viatura.patrimonio}</h2>
					<form id="editarViaturaForm">
						<div class="form-grid">
							<div class="form-row">
								<div class="form-group">
									<label for="editarPatrimonio">Patrimônio</label>
									<input type="text" id="editarPatrimonio" value="${viatura.patrimonio}" required readonly class="readonly-field">
								</div>
								<div class="form-group">
									<label for="editarPlaca">Placa</label>
									<input type="text" id="editarPlaca" value="${viatura.placa}" required placeholder="ABC-1234" class="placa-mask">
								</div>
							</div>

							<div class="form-row">
								<div class="form-group">
									<label for="editarTipo">Tipo de Viatura</label>
									<select id="editarTipo" required>
										<option value="">Selecione o tipo...</option>
										<option value="SEDAN" ${viatura.tipo === 'SEDAN' ? 'selected' : ''}>Sedan</option>
										<option value="HATCH" ${viatura.tipo === 'HATCH' ? 'selected' : ''}>Hatch</option>
										<option value="SUV" ${viatura.tipo === 'SUV' ? 'selected' : ''}>SUV</option>
										<option value="PICKUP" ${viatura.tipo === 'PICKUP' ? 'selected' : ''}>Pickup</option>
										<option value="MOTO" ${viatura.tipo === 'MOTO' ? 'selected' : ''}>Moto</option>
										<option value="CAMINHAO" ${viatura.tipo === 'CAMINHAO' ? 'selected' : ''}>Caminhão</option>
										<option value="ONIBUS" ${viatura.tipo === 'ONIBUS' ? 'selected' : ''}>Ônibus</option>
										<option value="BLINDADO" ${viatura.tipo === 'BLINDADO' ? 'selected' : ''}>Viatura Blindada</option>
									</select>
								</div>
								<div class="form-group">
									<label for="editarModelo">Modelo</label>
									<input type="text" id="editarModelo" value="${viatura.modelo}" required placeholder="Ex: XR300, Parati, Fox, Amarok...">
								</div>
							</div>

							<div class="form-row">
								<div class="form-group">
									<label for="editarAno">Ano</label>
									<input type="number" id="editarAno" value="${viatura.ano}" required min="1990" max="2030" placeholder="2024">
								</div>
								<div class="form-group">
									<label for="editarCor">Cor</label>
									<input type="text" id="editarCor" value="${viatura.cor}" required placeholder="Cor da viatura">
								</div>
							</div>

							<div class="form-row">
								<div class="form-group">
									<label for="editarLocadora">Locadora</label>
									<input type="text" id="editarLocadora" value="${viatura.locadora}" required placeholder="Nome da locadora">
								</div>
								<div class="form-group">
									<label for="editarNumeroCartao">Número do Cartão</label>
									<input type="text" id="editarNumeroCartao" value="${viatura.numero_cartao || viatura.numeroCartao}" required placeholder="Número do cartão de abastecimento">
								</div>
							</div>

							<div class="form-row">
								<div class="form-group">
									<label for="editarCombustivel">Tipo de Combustível</label>
									<select id="editarCombustivel" required>
										<option value="">Selecione...</option>
										<option value="GASOLINA" ${viatura.combustivel === 'GASOLINA' ? 'selected' : ''}>Gasolina</option>
										<option value="GASOLINA_ADITIVADA" ${viatura.combustivel === 'GASOLINA_ADITIVADA' ? 'selected' : ''}>Gasolina Aditivada</option>
										<option value="ETANOL" ${viatura.combustivel === 'ETANOL' ? 'selected' : ''}>Etanol</option>
										<option value="DIESEL" ${viatura.combustivel === 'DIESEL' ? 'selected' : ''}>Diesel</option>
										<option value="DIESEL_S10" ${viatura.combustivel === 'DIESEL_S10' ? 'selected' : ''}>Diesel S10</option>
										<option value="FLEX" ${viatura.combustivel === 'FLEX' ? 'selected' : ''}>Flex</option>
									</select>
								</div>
							</div>

							<!-- SEÇÃO DE SALDOS -->
							<div class="info-section" style="background: #f0f9ff; padding: 1rem; border-radius: 8px; border-left: 4px solid #1e3c72; margin: 1rem 0;">
								<h3 style="color: #1e3c72; margin-top: 0;">💰 Gerenciamento de Saldos</h3>
								
								<div class="form-row">
									<div class="form-group">
										<label for="editarSaldoAtual">Saldo Atual (R$)</label>
										<input type="number" id="editarSaldoAtual" value="${viatura.saldo || 0}" step="0.01" required min="0" placeholder="0.00">
										<small style="color: #666; font-size: 0.8rem;">Saldo disponível para uso</small>
									</div>
									<div class="form-group">
										<label for="editarSaldoBase">Saldo Base (R$)</label>
										<input type="number" id="editarSaldoBase" value="${viatura.saldo_original || viatura.saldo || 3000.00}" step="0.01" required min="0" placeholder="Valor para reset mensal">
										<small style="color: #666; font-size: 0.8rem;">Valor que será restaurado todo dia 1</small>
									</div>
								</div>
								
								<div class="info-card" style="background: #e8f4ff; padding: 0.75rem; border-radius: 6px; margin-top: 0.5rem;">
									<p style="margin: 0; font-size: 0.9rem; color: #1e3c72;">
										<strong>💡 Informação:</strong> O "Saldo Base" é o valor que será automaticamente restaurado todo dia 1° de cada mês. 
										O "Saldo Atual" é o valor disponível para uso no momento.
									</p>
								</div>
							</div>

							<div class="form-row">
								<div class="form-group">
									<label for="editarStatus">Status</label>
									<select id="editarStatus" required>
										<option value="ATIVA" ${viatura.status === 'ATIVA' ? 'selected' : ''}>Ativa</option>
										<option value="INATIVA" ${viatura.status === 'INATIVA' ? 'selected' : ''}>Inativa</option>
										${/* 
										<option value="MANUTENCAO" ${viatura.status === 'MANUTENCAO' ? 'selected' : ''}>Em Manutenção</option>
										<option value="RESERVA" ${viatura.status === 'RESERVA' ? 'selected' : ''}>Reserva</option>
										*/ ''}
									</select>
								</div>
								<div class="form-group">
									<label for="editarKmAtual">KM Atual</label>
									<input type="number" id="editarKmAtual" value="${viatura.km_atual || viatura.kmAtual}" required min="0" step="1" placeholder="Quilometragem atual">
								</div>
							</div>

							<div class="form-row">
								<div class="form-group full-width">
									<label for="editarObservacoes">Observações</label>
									<textarea id="editarObservacoes" placeholder="Observações sobre a viatura...">${viatura.observacoes || ''}</textarea>
								</div>
							</div>
						</div>

						<div id="editarViaturaError" class="error-message" style="display: none;"></div>
						<div id="editarViaturaSuccess" class="success-message" style="display: none;"></div>
						
						<div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
							<button type="submit" class="btn-primary">
								<span class="btn-icon">💾</span>
								Salvar Alterações
							</button>
							<button type="button" class="btn-secondary" onclick="frotaSystem.loadCadastroViaturaPage(document.getElementById('contentArea'))">
								<span class="btn-icon">↩️</span>
								Voltar sem salvar
							</button>
						</div>
					</form>
				</div>
			</div>
		`;

		document.getElementById('contentArea').innerHTML = formHTML;

		// Configurar máscara de placa
		const placaInput = document.getElementById('editarPlaca');
		if (placaInput) {
			placaInput.addEventListener('input', function(e) {
				let value = e.target.value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
				if (value.length > 3) {
					value = value.substring(0, 3) + '-' + value.substring(3);
				}
				e.target.value = value.substring(0, 8);
			});
		}

		// Configurar envio do formulário de edição
		document.getElementById('editarViaturaForm').addEventListener('submit', (e) => {
			e.preventDefault();
			this.salvarEdicaoViatura(id);
		});
	}

	// FUNÇÃO MODIFICADA: Salvar edição da viatura - COM GERENCIAMENTO DE SALDO BASE
	async salvarEdicaoViatura(viaturaId) {
		const viaturaIndex = this.viaturas.findIndex(v => v.id === viaturaId);
		if (viaturaIndex === -1) {
			this.mostrarMensagem('editarViaturaError', 'Viatura não encontrada!');
			return;
		}

		const formData = {
			patrimonio: document.getElementById('editarPatrimonio').value,
			placa: document.getElementById('editarPlaca').value,
			tipo: document.getElementById('editarTipo').value,
			modelo: document.getElementById('editarModelo').value,
			ano: document.getElementById('editarAno').value,
			cor: document.getElementById('editarCor').value,
			locadora: document.getElementById('editarLocadora').value,
			numero_cartao: document.getElementById('editarNumeroCartao').value,
			combustivel: document.getElementById('editarCombustivel').value,
			saldo: parseFloat(document.getElementById('editarSaldoAtual').value),
			saldo_original: parseFloat(document.getElementById('editarSaldoBase').value), // NOVO: Saldo base
			status: document.getElementById('editarStatus').value,
			km_atual: parseInt(document.getElementById('editarKmAtual').value),
			observacoes: document.getElementById('editarObservacoes').value
		};

		try {
			// Verificar se a placa já existe em outra viatura
			const viaturasExistentes = await DataService.getViaturas();
			const placaExistente = viaturasExistentes.find(v => v.placa === formData.placa && v.id !== viaturaId);
			if (placaExistente) {
				this.mostrarMensagem('editarViaturaError', 'Já existe uma viatura com esta placa.');
				return;
			}

			// Atualizar no SQLite
			await DataService.updateViatura(viaturaId, formData);

			// Atualizar localmente
			this.viaturas[viaturaIndex] = {
				...this.viaturas[viaturaIndex],
				...formData
			};
			
			this.mostrarMensagem('editarViaturaSuccess', 
				`Viatura atualizada com sucesso!\nSaldo base definido em: R$ ${formData.saldo_original.toFixed(2)}`);
			
			// Voltar para a lista após 2 segundos
			setTimeout(() => {
				this.loadCadastroViaturaPage(document.getElementById('contentArea'));
			}, 2000);
		} catch (error) {
			console.error('Erro ao atualizar viatura:', error);
			this.mostrarMensagem('editarViaturaError', 'Erro ao atualizar viatura. Tente novamente.');
		}
	}

    // FUNÇÃO MODIFICADA: Excluir viatura
    async excluirViatura(viaturaId) {
        if (confirm('Tem certeza que deseja excluir esta viatura?')) {
            try {
                // Excluir do SQLite
                await DataService.deleteViatura(viaturaId);
                
                // Atualizar localmente
                this.viaturas = this.viaturas.filter(v => v.id !== viaturaId);
                
                this.loadCadastroViaturaPage(document.getElementById('contentArea'));
            } catch (error) {
                console.error('Erro ao excluir viatura:', error);
                alert('Erro ao excluir viatura. Tente novamente.');
            }
        }
    }
	
	
	
	
	
	
	
	
	//###############################################################################################################
	//INICIO DOS PROCESSOS DA APGINA DE EMPRESTIMO DE Viaturas
	//###############################################################################################################

	// ESTÁ FUNÇÃO CARREGA A PAGINA PRINCIPAL DO EMPRESTIMO DE VÍATURAS

	async loadEmprestimoViaturaPage(container) {
		const user = auth.getCurrentUser();
		
		// Verificar se há viaturas disponíveis para empréstimo
		const viaturasDisponiveis = this.viaturas.filter(v => 
			v.status === 'ATIVA' && 
			!this.registrosUso.some(registro => 
				registro.viatura_id === v.id && !registro.km_final
			)
		);

		container.innerHTML = `
			<div class="page-content fade-in">
				<div class="form-section">
					<h2>📝 Empréstimo de Viatura para Outra Unidade</h2>
					
					<!-- Notificação informativa -->
					<div style="margin-bottom: 1rem; padding: 1rem; background: #fff3cd; border-radius: 6px; border-left: 4px solid #ffc107;">
						<strong>⚠️ Informação Importante:</strong> 
						<p style="margin: 0.5rem 0;">Esta funcionalidade permite registrar o empréstimo de uma viatura para outra unidade. Preencha todos os campos abaixo para registrar o empréstimo.</p>
					</div>
					
					<form id="emprestimoViaturaForm">
						<div class="form-grid">
							<h3>🚗 Dados da Viatura</h3>
							<div class="form-row">
								<div class="form-group">
									<label for="emprestimoViatura">Viatura para Empréstimo</label>
									<select id="emprestimoViatura" required>
										<option value="">Selecione a viatura...</option>
										${viaturasDisponiveis.map(v => 
											`<option value="${v.id}">${v.patrimonio} - ${v.placa} - ${v.modelo}</option>`
										).join('')}
									</select>
								</div>
							</div>
							
							<h3>👤 Dados do Solicitante</h3>
							<div class="form-row">
								<div class="form-group">
									<label for="solicitanteNome">Nome Completo do Solicitante</label>
									<input type="text" id="solicitanteNome" required placeholder="Nome completo do solicitante">
								</div>
								<div class="form-group">
									<label for="solicitanteMatricula">Matrícula</label>
									<input type="text" id="solicitanteMatricula" required placeholder="Matrícula do solicitante">
								</div>
							</div>
							
							<div class="form-row">
								<div class="form-group">
									<label for="solicitanteGraduacao">Graduação</label>
									<input type="text" id="solicitanteGraduacao" required placeholder="Ex: Sd, Cb, 3º Sgt...">
								</div>
								<div class="form-group">
									<label for="solicitanteUnidade">BPM do Motorista</label>
									<input type="text" id="solicitanteUnidade" required placeholder="Ex: 4º BPM, 1º BPM, CP...">
								</div>
							</div>
							
							<div class="form-row">
								<div class="form-group">
									<label for="solicitanteCpf">CPF</label>
									<input type="text" id="solicitanteCpf" required placeholder="CPF do solicitante">
								</div>
								<div class="form-group">
									<label for="solicitanteTelefone">Telefone</label>
									<input type="text" id="solicitanteTelefone" required placeholder="Telefone do solicitante">
								</div>
							</div>
							
							<h3>🎯 Finalidade do Empréstimo</h3>
							<div class="form-row">
								<div class="form-group full-width">
									<label for="emprestimoFinalidade">Finalidade/Missão</label>
									<input type="text" id="emprestimoFinalidade" required placeholder="Descreva a finalidade do empréstimo...">
								</div>
							</div>
							
							<h3>📅 Período do Empréstimo</h3>
							<div class="form-row">
								<div class="form-group">
									<label for="emprestimoDataInicio">Data de Saída</label>
									<input type="date" id="emprestimoDataInicio" required>
								</div>
								<div class="form-group">
									<label for="emprestimoHoraInicio">Hora de Saída (HH:MM)</label>
									<input type="text" id="emprestimoHoraInicio" required 
										   pattern="[0-2][0-9]:[0-5][0-9]" 
										   placeholder="HH:MM" 
										   title="Formato: 00:00 a 23:59"
										   maxlength="5">
									<small class="hint-text">Formato: 00:00 a 23:59</small>
								</div>
							</div>
							
							<div class="form-row">
								<div class="form-group">
									<label for="emprestimoDataPrevisao">Previsão de Retorno</label>
									<input type="date" id="emprestimoDataPrevisao" required>
								</div>
								<div class="form-group">
									<label for="emprestimoHoraPrevisao">Hora Prevista (HH:MM)</label>
									<input type="text" id="emprestimoHoraPrevisao" required 
										   pattern="[0-2][0-9]:[0-5][0-9]" 
										   placeholder="HH:MM" 
										   title="Formato: 00:00 a 23:59"
										   maxlength="5">
									<small class="hint-text">Formato: 00:00 a 23:59</small>
								</div>
							</div>
							
							<h3>📍 Destino</h3>
							<div class="form-row">
								<div class="form-group full-width">
									<label for="unidadeDestino">Unidade de Destino</label>
									<input type="text" id="unidadeDestino" required placeholder="Ex: 1º BPM - Recife, 2º BPM - Olinda...">
									<small class="hint-text">Informe a unidade que receberá a viatura</small>
								</div>
							</div>
							
							<div class="form-row">
								<div class="form-group full-width">
									<label for="emprestimoObservacoes">Observações Adicionais</label>
									<textarea id="emprestimoObservacoes" placeholder="Observações sobre o empréstimo, condições especiais, etc..." rows="3"></textarea>
								</div>
							</div>
							
							<h3>👮 Dados do Responsável pelo Registro</h3>
							<div class="form-row">
								<div class="form-group">
									<label for="responsavelNome">Nome</label>
									<input type="text" id="responsavelNome" value="${user?.nome_guerra || user?.nome || ''}" readonly>
								</div>
								<div class="form-group">
									<label for="responsavelMatricula">Matrícula</label>
									<input type="text" id="responsavelMatricula" value="${user?.matricula || ''}" readonly>
								</div>
							</div>
							
							<div class="form-row">
								<div class="form-group">
									<label for="responsavelGraduacao">Graduação</label>
									<input type="text" id="responsavelGraduacao" value="${user?.graduacao || ''}" readonly>
								</div>
								<div class="form-group">
									<label for="responsavelUnidade">Unidade</label>
									<input type="text" id="responsavelUnidade" value="4º BPM - Barreto de Menezes" readonly>
								</div>
							</div>
						</div>
						
						<div id="emprestimoError" style="display: none; background: #fee; color: #c00; padding: 10px; border-radius: 4px; margin-bottom: 10px;"></div>
						<div id="emprestimoSuccess" style="display: none; background: #dfd; color: #080; padding: 10px; border-radius: 4px; margin-bottom: 10px;"></div>
						
						<button type="submit" class="btn-primary">
							<span class="btn-icon">📝</span>
							Registrar Empréstimo
						</button>
					</form>
				</div>
				
				<!-- Lista de Empréstimos Recentes -->
				<div class="form-section">
					<h2>📋 Empréstimos Recentes</h2>
					<div class="table-container">
						<table class="data-table">
							<thead>
								<tr>
									<th>Data</th>
									<th>Viatura</th>
									<th>Solicitante</th>
									<th>Unidade Destino</th>
									<th>Status</th>
									<th>Ações</th>
								</tr>
							</thead>
							<tbody id="listaEmprestimos">
								${this.gerarListaEmprestimos()}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		`;
		
		// Configurar data atual
		const hoje = new Date();
		const amanha = new Date();
		amanha.setDate(hoje.getDate() + 1);
		
		// Formatar datas
		const formatarData = (data) => {
			const ano = data.getFullYear();
			const mes = String(data.getMonth() + 1).padStart(2, '0');
			const dia = String(data.getDate()).padStart(2, '0');
			return `${ano}-${mes}-${dia}`;
		};
		
		// Obter hora atual formatada
		const formatarHora = (data) => {
			const horas = String(data.getHours()).padStart(2, '0');
			const minutos = String(data.getMinutes()).padStart(2, '0');
			return `${horas}:${minutos}`;
		};
		
		// Preencher datas
		document.getElementById('emprestimoDataInicio').value = formatarData(hoje);
		document.getElementById('emprestimoDataPrevisao').value = formatarData(amanha);
		document.getElementById('emprestimoHoraInicio').value = formatarHora(hoje);
		document.getElementById('emprestimoHoraPrevisao').value = '18:00'; // Hora padrão para retorno
		
		// Configurar máscaras de hora
		this.configurarMascaraHora('emprestimoHoraInicio');
		this.configurarMascaraHora('emprestimoHoraPrevisao');
		
		// Configurar evento do formulário
		document.getElementById('emprestimoViaturaForm').addEventListener('submit', (e) => {
			e.preventDefault();
			this.registrarEmprestimoViatura();
		});

		// NOVO: Verificar se os botões estão sendo gerados
		// FUNÇÃO APENAS DE DEBUG, COLOQUEI QUANDO ESTAVA CRIANDO OS BOTÕES 
		// ESSA FUNÇÃO PODE SER RETIRADA, MAS A DEIXEI POIS NÃO INTERFERE.
		setTimeout(() => {
			console.log('Verificando botões na tabela após carregamento...');
			const totalRows = document.querySelectorAll('#listaEmprestimos tr').length;
			const editButtons = document.querySelectorAll('.btn-edit').length;
			const deleteButtons = document.querySelectorAll('.btn-delete').length;
			const viewButtons = document.querySelectorAll('.btn-view').length;
			const successButtons = document.querySelectorAll('.btn-success').length;
			
			console.log(`Estatísticas da tabela:
			- Total de linhas: ${totalRows}
			- Botões Editar: ${editButtons}
			- Botões Excluir: ${deleteButtons}
			- Botões Ver: ${viewButtons}
			- Botões Finalizar: ${successButtons}`);
			
			// Chamar configurarEventListeners
			this.configurarEventListenersEmprestimos();
		}, 200);
	}

	// FUNÇÃO: Gerar lista de empréstimos COM BOTÕES DE AÇÃO COMPLETOS
	gerarListaEmprestimos() {
		const emprestimosOrdenados = [...this.emprestimos]
			.sort((a, b) => new Date(b.data_inicial || b.created_at) - new Date(a.data_inicial || a.created_at))
			.slice(0, 10);

		if (emprestimosOrdenados.length === 0) {
			return `
				<tr>
					<td colspan="6" style="text-align: center; padding: 2rem;">
						<div style="color: #6c757d;">
							<span style="font-size: 3rem;">📝</span>
							<p>Nenhum empréstimo registrado</p>
							<small>Os empréstimos aparecerão aqui</small>
						</div>
					</td>
				</tr>
			`;
		}

		const app = this;

		return emprestimosOrdenados.map(emprestimo => {
			const viatura = this.viaturas.find(v => v.id === emprestimo.viatura_id);
			const viaturaInfo = viatura ? `${viatura.patrimonio} - ${viatura.placa}` : 'N/E';
			const dataFormatada = app.formatarDataDoBanco(emprestimo.data_inicial || emprestimo.created_at);
			
			let status = emprestimo.status || 'ATIVO';
			let statusClass = 'status-ativo';
			
			if (status === 'FINALIZADO' || status === 'DEVOLVIDO') {
				statusClass = 'status-finalizada';
			} else {
				const hoje = new Date();
				const dataPrevisao = new Date(emprestimo.data_final);
				if (hoje > dataPrevisao && status === 'ATIVO') {
					status = 'ATRASADO';
					statusClass = 'status-pendente';
				}
			}
			
			// Verificar se pode editar/excluir (apenas empréstimos ATIVOS ou ATRASADOS)
			const podeEditarExcluir = status === 'ATIVO' || status === 'ATRASADO';
			
			return `
				<tr data-emprestimo-id="${emprestimo.id}">
					<td>${dataFormatada}</td>
					<td><strong>${viaturaInfo}</strong></td>
					<td>${emprestimo.condutor_nome}</td>
					<td>${emprestimo.unidade_destino || emprestimo.condutor_unidade || 'N/E'}</td>
					<td>
						<span class="status-badge ${statusClass}">${status}</span>
					</td>
					<td class="action-buttons">
						<button class="btn-icon btn-view" data-id="${emprestimo.id}" title="Ver detalhes">
							👁️
						</button>
						${podeEditarExcluir ? `
						<button class="btn-icon btn-edit" data-id="${emprestimo.id}" title="Editar empréstimo">
							✏️
						</button>
						<button class="btn-icon btn-delete" data-id="${emprestimo.id}" title="Excluir empréstimo">
							🗑️
						</button>
						` : ''}
						${status === 'ATIVO' || status === 'ATRASADO' ? `
						<button class="btn-icon btn-success" data-id="${emprestimo.id}" title="Finalizar empréstimo">
							✅
						</button>
						` : ''}
					</td>
				</tr>
			`;
		}).join('');
	}

	// FUNÇÃO: Configurar event listeners para os botões de empréstimo
	configurarEventListenersEmprestimos() {
		// Adicionar event listeners aos botões "Ver detalhes"
		document.querySelectorAll('.btn-view[data-id]').forEach(button => {
			button.addEventListener('click', (e) => {
				e.preventDefault();
				e.stopPropagation();
				const id = button.getAttribute('data-id');
				this.verDetalhesEmprestimo(id);
			});
		});
		
		// Adicionar event listeners aos botões "Editar"
		document.querySelectorAll('.btn-edit[data-id]').forEach(button => {
			button.addEventListener('click', (e) => {
				e.preventDefault();
				e.stopPropagation();
				const id = button.getAttribute('data-id');
				this.editarEmprestimo(id);
			});
		});
		
		// Adicionar event listeners aos botões "Excluir"
		document.querySelectorAll('.btn-delete[data-id]').forEach(button => {
			button.addEventListener('click', (e) => {
				e.preventDefault();
				e.stopPropagation();
				const id = button.getAttribute('data-id');
				this.excluirEmprestimo(id);
			});
		});
		
		// Adicionar event listeners aos botões "Finalizar"
		document.querySelectorAll('.btn-success[data-id]').forEach(button => {
			button.addEventListener('click', (e) => {
				e.preventDefault();
				e.stopPropagation();
				const id = button.getAttribute('data-id');
				this.finalizarEmprestimo(id);
			});
		});
	}

	// FUNÇÃO: Registrar empréstimo de viatura - VERSÃO COM RECONFIGURAÇÃO DE LISTENERS
	async registrarEmprestimoViatura() {
		const user = auth.getCurrentUser();
		const viaturaId = document.getElementById('emprestimoViatura').value;
		
		if (!viaturaId) {
			this.mostrarMensagemEmprestimo('error', 'Selecione uma viatura para o empréstimo.');
			return;
		}
		
		// Validar hora de saída
		const horaInicio = document.getElementById('emprestimoHoraInicio').value;
		const validacaoHoraInicio = this.validarHora(horaInicio);
		if (!validacaoHoraInicio.valido) {
			this.mostrarMensagemEmprestimo('error', validacaoHoraInicio.mensagem);
			return;
		}
		
		// Validar hora de previsão
		const horaPrevisao = document.getElementById('emprestimoHoraPrevisao').value;
		const validacaoHoraPrevisao = this.validarHora(horaPrevisao);
		if (!validacaoHoraPrevisao.valido) {
			this.mostrarMensagemEmprestimo('error', validacaoHoraPrevisao.mensagem);
			return;
		}
		
		// Validar datas
		const dataInicio = new Date(document.getElementById('emprestimoDataInicio').value);
		const dataPrevisao = new Date(document.getElementById('emprestimoDataPrevisao').value);
		
		if (dataPrevisao < dataInicio) {
			this.mostrarMensagemEmprestimo('error', 'A data de previsão de retorno não pode ser anterior à data de saída.');
			return;
		}
		
		// Buscar viatura para obter KM atual
		const viatura = this.viaturas.find(v => v.id === viaturaId);
		if (!viatura) {
			this.mostrarMensagemEmprestimo('error', 'Viatura não encontrada.');
			return;
		}
		
		// Verificar se a viatura está disponível
		const viaturaEmUso = this.registrosUso.some(registro => 
			registro.viatura_id === viaturaId && !registro.km_final
		);
		
		if (viaturaEmUso) {
			this.mostrarMensagemEmprestimo('error', 'Esta viatura está em uso no momento e não pode ser emprestada.');
			return;
		}
		
		// Preparar objeto no formato que a API espera
		const emprestimoData = {
			condutor_grad: document.getElementById('solicitanteGraduacao').value,
			condutor_matricula: document.getElementById('solicitanteMatricula').value,
			condutor_nome: document.getElementById('solicitanteNome').value,
			condutor_cpf: document.getElementById('solicitanteCpf').value,
			condutor_unidade: document.getElementById('solicitanteUnidade').value,
			condutor_telefone: document.getElementById('solicitanteTelefone').value,
			viatura_id: viaturaId,
			finalidade: document.getElementById('emprestimoFinalidade').value,
			data_inicial: document.getElementById('emprestimoDataInicio').value,
			hora_inicial: horaInicio,
			data_final: document.getElementById('emprestimoDataPrevisao').value,
			hora_final: horaPrevisao,
			km_inicial: viatura.km_atual || 0,
			km_previsto: null,
			observacoes: `Destino: ${document.getElementById('unidadeDestino').value}\n${document.getElementById('emprestimoObservacoes').value || ''}`,
			responsavel: document.getElementById('responsavelNome').value,
			responsavel_matricula: document.getElementById('responsavelMatricula').value,
			responsavel_graduacao: document.getElementById('responsavelGraduacao').value,
			status: 'ATIVO'
		};
		
		console.log('Dados sendo enviados para API:', emprestimoData);
		
		try {
			const response = await fetch(`${API_BASE_URL}?action=createEmprestimo`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					'Authorization': `Bearer ${user?.token || ''}`
				},
				body: JSON.stringify(emprestimoData)
			});
			
			const result = await response.json();
			console.log('Resposta da API:', result);
			
			if (result.success) {
				// Atualizar localmente
				emprestimoData.id = result.id;
				emprestimoData.created_at = new Date().toISOString();
				this.emprestimos.push(emprestimoData);
				
				this.mostrarMensagemEmprestimo('success', 'Empréstimo registrado com sucesso!');
				
				// Resetar formulário mantendo campos do responsável
				const responsavelNome = document.getElementById('responsavelNome').value;
				const responsavelMatricula = document.getElementById('responsavelMatricula').value;
				const responsavelGraduacao = document.getElementById('responsavelGraduacao').value;
				
				document.getElementById('emprestimoViaturaForm').reset();
				
				// Restaurar valores dos campos de responsável
				document.getElementById('responsavelNome').value = responsavelNome;
				document.getElementById('responsavelMatricula').value = responsavelMatricula;
				document.getElementById('responsavelGraduacao').value = responsavelGraduacao;
				
				// Atualizar datas
				const hoje = new Date();
				const amanha = new Date();
				amanha.setDate(hoje.getDate() + 1);
				
				document.getElementById('emprestimoDataInicio').value = hoje.toISOString().split('T')[0];
				document.getElementById('emprestimoDataPrevisao').value = amanha.toISOString().split('T')[0];
				document.getElementById('emprestimoHoraInicio').value = hoje.getHours().toString().padStart(2, '0') + ':' + hoje.getMinutes().toString().padStart(2, '0');
				document.getElementById('emprestimoHoraPrevisao').value = '18:00';
				
				// Atualizar lista
				const listaContainer = document.getElementById('listaEmprestimos');
				if (listaContainer) {
					listaContainer.innerHTML = this.gerarListaEmprestimos();
					
					// RECONFIGURAR OS EVENT LISTENERS
					console.log('Reconfigurando event listeners após criar empréstimo...');
					this.configurarEventListenersEmprestimos();
				}
				
			} else {
				this.mostrarMensagemEmprestimo('error', 'Erro ao registrar empréstimo: ' + (result.message || 'Tente novamente.'));
			}
		} catch (error) {
			console.error('Erro ao registrar empréstimo:', error);
			this.mostrarMensagemEmprestimo('error', 'Erro de conexão. Verifique sua internet e tente novamente.');
		}
	}

	// FUNÇÃO: Ver detalhes do empréstimo (com seção de observações da devolução)
	async verDetalhesEmprestimo(id) {
		try {
			const emprestimo = this.emprestimos.find(e => e.id === id);
			if (!emprestimo) {
				alert('Empréstimo não encontrado!');
				return;
			}

			const viatura = this.viaturas.find(v => v.id === emprestimo.viatura_id);
			
			// Função para formatar data
			const formatarDataDoBanco = (dataString) => {
				if (!dataString) return 'Não informado';
				if (typeof dataString === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dataString)) {
					const [ano, mes, dia] = dataString.split('-');
					return `${dia}/${mes}/${ano}`;
				}
				return String(dataString);
			};

			// Extrair observações da devolução do campo observacoes
			const extrairObservacoesDevolucao = (observacoesCompletas) => {
				if (!observacoesCompletas) return { observacoesIniciais: 'Nenhuma observação registrada.', observacoesDevolucao: null };
				
				const partes = observacoesCompletas.split('--- DEVOLUÇÃO ---');
				
				if (partes.length === 1) {
					return { 
						observacoesIniciais: observacoesCompletas.trim() || 'Nenhuma observação registrada.',
						observacoesDevolucao: null 
					};
				}
				
				return { 
					observacoesIniciais: partes[0].trim() || 'Nenhuma observação registrada.',
					observacoesDevolucao: partes[1].trim() 
				};
			};

			// Extrair observações
			const { observacoesIniciais, observacoesDevolucao } = extrairObservacoesDevolucao(emprestimo.observacoes);
			
			// Criar nova aba com os detalhes
			const novaAba = window.open('', '_blank');
			novaAba.document.write(`
				<!DOCTYPE html>
				<html lang="pt-BR">
				<head>
					<meta charset="UTF-8">
					<meta name="viewport" content="width=device-width, initial-scale=1.0">
					<title>Detalhes do Empréstimo - ${viatura?.patrimonio || emprestimo.id}</title>
					<style>
						/* Estilos mantidos iguais */
						body {
							font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
							line-height: 1.6;
							color: #333;
							background-color: #f8f9fa;
							margin: 0;
							padding: 20px;
						}
						.container {
							max-width: 900px;
							margin: 0 auto;
							background: white;
							padding: 2rem;
							border-radius: 12px;
							box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
						}
						h1 {
							color: #1e3c72;
							margin-bottom: 1.5rem;
							text-align: center;
							border-bottom: 2px solid #f0f0f0;
							padding-bottom: 0.5rem;
						}
						.section {
							margin-bottom: 2rem;
							padding: 1.5rem;
							background: #f8f9fa;
							border-radius: 8px;
							border-left: 4px solid #1e3c72;
						}
						.section h2 {
							color: #1e3c72;
							margin-top: 0;
							margin-bottom: 1rem;
							font-size: 1.2rem;
						}
						.info-grid {
							display: grid;
							grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
							gap: 1rem;
						}
						.info-item {
							display: flex;
							flex-direction: column;
							margin-bottom: 0.5rem;
						}
						.info-label {
							font-weight: 600;
							color: #666;
							font-size: 0.9rem;
							margin-bottom: 0.25rem;
						}
						.info-value {
							font-size: 1rem;
							color: #333;
							padding: 4px 8px;
							background: white;
							border-radius: 4px;
							border: 1px solid #e0e0e0;
						}
						.status-badge {
							padding: 0.5rem 1rem;
							border-radius: 12px;
							font-size: 0.9rem;
							font-weight: 600;
							display: inline-block;
						}
						.status-ativo {
							background: #d1fae5;
							color: #065f46;
						}
						.status-pendente {
							background: #fff3cd;
							color: #856404;
						}
						.status-finalizada {
							background: #e8f5e8;
							color: #2e7d32;
						}
						.print-btn {
							background: #1e3c72;
							color: white;
							border: none;
							padding: 12px 24px;
							border-radius: 8px;
							cursor: pointer;
							font-size: 1rem;
							margin-top: 1rem;
							display: block;
							width: 100%;
							transition: background 0.3s;
						}
						.print-btn:hover {
							background: #2a5298;
						}
						.observacoes {
							white-space: pre-wrap;
							word-wrap: break-word;
							background: white;
							padding: 1rem;
							border-radius: 4px;
							border: 1px solid #e0e0e0;
							font-family: monospace;
						}
						.observacoes-devolucao {
							background: #f8f9fa;
							border-left: 4px solid #28a745;
							padding: 1rem;
							margin-top: 1rem;
							border-radius: 4px;
						}
						.observacoes-devolucao h3 {
							color: #28a745;
							margin-top: 0;
							font-size: 1.1rem;
						}
						@media print {
							body { background: white; }
							.container { box-shadow: none; }
							.print-btn { display: none; }
							.section { break-inside: avoid; }
						}
					</style>
				</head>
				<body>
					<div class="container">
						<h1>📋 Detalhes do Empréstimo de Viatura</h1>
						
						<div class="section">
							<h2>📊 Status do Empréstimo</h2>
							<div class="info-item">
								<span class="info-label">Status Atual</span>
								<span class="status-badge ${emprestimo.status === 'FINALIZADO' || emprestimo.status === 'DEVOLVIDO' ? 'status-finalizada' : emprestimo.status === 'ATRASADO' ? 'status-pendente' : 'status-ativo'}">
									${emprestimo.status || 'ATIVO'}
								</span>
							</div>
							<div class="info-item">
								<span class="info-label">ID do Empréstimo</span>
								<span class="info-value">${emprestimo.id}</span>
							</div>
							<div class="info-item">
								<span class="info-label">Registrado em</span>
								<span class="info-value">${formatarDataDoBanco(emprestimo.created_at)}</span>
							</div>
						</div>

						<div class="section">
							<h2>🚗 Dados da Viatura Emprestada</h2>
							<div class="info-grid">
								<div class="info-item">
									<span class="info-label">Patrimônio</span>
									<span class="info-value">${viatura?.patrimonio || 'N/E'}</span>
								</div>
								<div class="info-item">
									<span class="info-label">Placa</span>
									<span class="info-value">${viatura?.placa || 'N/E'}</span>
								</div>
								<div class="info-item">
									<span class="info-label">Modelo</span>
									<span class="info-value">${viatura?.modelo || 'N/E'}</span>
								</div>
								<div class="info-item">
									<span class="info-label">Tipo</span>
									<span class="info-value">${viatura?.tipo || 'N/E'}</span>
								</div>
								<div class="info-item">
									<span class="info-label">KM Inicial (saída)</span>
									<span class="info-value">${emprestimo.km_inicial?.toLocaleString() || '0'} km</span>
								</div>
								${emprestimo.km_devolucao ? `
								<div class="info-item">
									<span class="info-label">KM Devolução</span>
									<span class="info-value">${emprestimo.km_devolucao?.toLocaleString() || '0'} km</span>
								</div>
								` : ''}
							</div>
						</div>

						<div class="section">
							<h2>👤 Dados do Solicitante</h2>
							<div class="info-grid">
								<div class="info-item">
									<span class="info-label">Nome Completo</span>
									<span class="info-value">${emprestimo.condutor_nome || 'N/E'}</span>
								</div>
								<div class="info-item">
									<span class="info-label">Graduação</span>
									<span class="info-value">${emprestimo.condutor_grad || 'N/E'}</span>
								</div>
								<div class="info-item">
									<span class="info-label">Matrícula</span>
									<span class="info-value">${emprestimo.condutor_matricula || 'N/E'}</span>
								</div>
								<div class="info-item">
									<span class="info-label">CPF</span>
									<span class="info-value">${emprestimo.condutor_cpf || 'N/E'}</span>
								</div>
								<div class="info-item">
									<span class="info-label">Telefone</span>
									<span class="info-value">${emprestimo.condutor_telefone || 'N/E'}</span>
								</div>
								<div class="info-item">
									<span class="info-label">BPM do Motorista</span>
									<span class="info-value">${emprestimo.condutor_unidade || 'N/E'}</span>
								</div>
							</div>
						</div>

						<div class="section">
							<h2>📅 Período do Empréstimo</h2>
							<div class="info-grid">
								<div class="info-item">
									<span class="info-label">Data de Saída</span>
									<span class="info-value">${formatarDataDoBanco(emprestimo.data_inicial)}</span>
								</div>
								<div class="info-item">
									<span class="info-label">Hora de Saída</span>
									<span class="info-value">${emprestimo.hora_inicial || 'N/E'}</span>
								</div>
								<div class="info-item">
									<span class="info-label">Data Previsão Retorno</span>
									<span class="info-value">${formatarDataDoBanco(emprestimo.data_final)}</span>
								</div>
								<div class="info-item">
									<span class="info-label">Hora Previsão Retorno</span>
									<span class="info-value">${emprestimo.hora_final || 'N/E'}</span>
								</div>
								${emprestimo.data_devolucao ? `
								<div class="info-item">
									<span class="info-label">Data Real de Devolução</span>
									<span class="info-value">${formatarDataDoBanco(emprestimo.data_devolucao)}</span>
								</div>
								` : ''}
							</div>
						</div>

						<div class="section">
							<h2>🎯 Finalidade do Empréstimo</h2>
							<div class="info-item">
								<span class="info-label">Finalidade/Missão</span>
								<span class="info-value">${emprestimo.finalidade || 'Não especificada'}</span>
							</div>
						</div>

						<div class="section">
							<h2>📝 Observações do Empréstimo</h2>
							<div class="observacoes">${observacoesIniciais}</div>
							
							${observacoesDevolucao ? `
							<div class="observacoes-devolucao">
								<h3>📋 Observações da Devolução</h3>
								<div class="observacoes">${observacoesDevolucao}</div>
							</div>
							` : ''}
						</div>

						<!-- SEÇÃO CORRIGIDA: Agora usa os campos específicos do responsável -->
						<div class="section">
							<h2>👮 Responsável pelo Registro</h2>
							<div class="info-grid">
								<div class="info-item">
									<span class="info-label">Nome do Responsável</span>
									<span class="info-value">${emprestimo.responsavel || emprestimo.responsavel_nome || 'Não informado'}</span>
								</div>
								<div class="info-item">
									<span class="info-label">Matrícula do Responsável</span>
									<span class="info-value">${emprestimo.responsavel_matricula || 'N/E'}</span>
								</div>
								<div class="info-item">
									<span class="info-label">Graduação do Responsável</span>
									<span class="info-value">${emprestimo.responsavel_graduacao || 'N/E'}</span>
								</div>
								<div class="info-item">
									<span class="info-label">Unidade</span>
									<span class="info-value">4º BPM - Barreto de Menezes</span>
								</div>
							</div>
						</div>

						<button class="print-btn" onclick="window.print()">
							🖨️ Imprimir Relatório Completo
						</button>
					</div>
				</body>
				</html>
			`);
			novaAba.document.close();
			
		} catch (error) {
			console.error('Erro ao abrir detalhes do empréstimo:', error);
			alert('Erro ao abrir os detalhes. Tente novamente.');
		}
	}

	// FUNÇÃO: Finalizar empréstimo com modal - VERSÃO ATUALIZADA
	async finalizarEmprestimo(id) {
		try {
			// Buscar dados do empréstimo
			const emprestimo = this.emprestimos.find(e => e.id === id);
			if (!emprestimo) {
				alert('Empréstimo não encontrado!');
				return;
			}

			// Buscar dados da viatura
			const viatura = this.viaturas.find(v => v.id === emprestimo.viatura_id);
			if (!viatura) {
				alert('Viatura não encontrada!');
				return;
			}

			// Criar modal de finalização com IDs CORRETOS
			const modalHtml = `
				<div id="modalFinalizarEmprestimo" class="modal-overlay" style="display: flex;">
					<div class="modal-content" style="max-width: 500px; margin: auto;">
						<div class="modal-header">
							<h3>✅ Finalizar Empréstimo</h3>
							<span class="close-btn" onclick="app.fecharModalFinalizar()">&times;</span>
						</div>
						<div class="modal-body">
							<div style="margin-bottom: 1rem; padding: 1rem; background: #f8f9fa; border-radius: 6px;">
								<strong>Viatura:</strong> ${viatura.patrimonio} - ${viatura.placa}<br>
								<strong>Solicitante:</strong> ${emprestimo.condutor_grad} ${emprestimo.condutor_nome}<br>
								<strong>KM Inicial:</strong> ${emprestimo.km_inicial?.toLocaleString() || 0} km
							</div>
							
							<form id="formFinalizarEmprestimo">
								<input type="hidden" id="emprestimoId" value="${id}">
								
								<div class="form-group">
									<label for="kmDevolucao">KM de Devolução *</label>
									<input type="number" 
										   id="kmDevolucao" 
										   required 
										   min="${emprestimo.km_inicial || 0}" 
										   value=""  ${/*-- INICIA LIMPO -->*/''}
										   step="1">
									<small class="hint-text">KM da viatura no momento da devolução</small>
								</div>
								
								<div class="form-row">
									<div class="form-group">
										<label for="dataDevolucao">Data de Devolução</label>
										<input type="date" 
											   id="dataDevolucao" 
											   value="${new Date().toISOString().split('T')[0]}">
									</div>
									<div class="form-group">
										<label for="horaDevolucao">Hora de Devolução (HH:MM)</label>
										<input type="text" 
											   id="horaDevolucao" 
											   pattern="[0-2][0-9]:[0-5][0-9]" 
											   placeholder="HH:MM"
											   value="${new Date().getHours().toString().padStart(2, '0')}:${new Date().getMinutes().toString().padStart(2, '0')}"
											   maxlength="5">
									</div>
								</div>
								
								<div class="form-group">
									<label for="observacoesDevolucao">Observações da Devolução *</label>
									<textarea id="observacoesDevolucao" 
											  rows="3" 
											  required
											  placeholder="Estado da viatura, problemas encontrados, etc."></textarea>
									<small class="hint-text">Estas observações serão exibidas na seção "Status do Empréstimo" ao ver os detalhes</small>
								</div>
								
								<div id="msgFinalizar" style="display: none; padding: 10px; border-radius: 4px; margin: 10px 0;"></div>
							</form>
						</div>
						<div class="modal-footer">
							<button type="button" class="btn-secondary" onclick="app.fecharModalFinalizar()">Cancelar</button>
							<button type="button" class="btn-primary" onclick="app.confirmarFinalizacaoEmprestimo()">
								<span class="btn-icon">✅</span>
								Finalizar Empréstimo
							</button>
						</div>
					</div>
				</div>
			`;

			// Remover modal existente se houver
			const modalExistente = document.getElementById('modalFinalizarEmprestimo');
			if (modalExistente) {
				modalExistente.remove();
			}

			// Adicionar modal ao corpo
			const modalContainer = document.createElement('div');
			modalContainer.innerHTML = modalHtml;
			document.body.appendChild(modalContainer);

			// Adicionar estilos do modal
			const style = document.createElement('style');
			style.textContent = `
				.modal-overlay {
					position: fixed;
					top: 0;
					left: 0;
					width: 100%;
					height: 100%;
					background: rgba(0,0,0,0.5);
					z-index: 9999;
					display: flex;
					align-items: center;
					justify-content: center;
				}
				.modal-content {
					background: white;
					border-radius: 8px;
					box-shadow: 0 4px 20px rgba(0,0,0,0.2);
					overflow: hidden;
				}
				.modal-header {
					background: #1e3c72;
					color: white;
					padding: 1rem 1.5rem;
					display: flex;
					justify-content: space-between;
					align-items: center;
				}
				.modal-header h3 {
					margin: 0;
					font-size: 1.2rem;
				}
				.close-btn {
					font-size: 1.5rem;
					cursor: pointer;
					line-height: 1;
				}
				.modal-body {
					padding: 1.5rem;
					max-height: 70vh;
					overflow-y: auto;
				}
				.modal-footer {
					padding: 1rem 1.5rem;
					background: #f8f9fa;
					display: flex;
					justify-content: flex-end;
					gap: 0.5rem;
				}
			`;
			
			// Adicionar estilo apenas se não existir
			if (!document.getElementById('modal-style')) {
				style.id = 'modal-style';
				document.head.appendChild(style);
			}

			// Configurar máscara de hora
			this.configurarMascaraHora('horaDevolucao');

			// Garantir que o contexto global esteja disponível
			window.app = this;

		} catch (error) {
			console.error('Erro ao abrir modal de finalização:', error);
			alert('Erro ao processar solicitação. Tente novamente.');
		}
	}

	// FUNÇÃO: Confirmar finalização do empréstimo - VERSÃO OTIMIZADA COM OBSERVAÇÕES
	async confirmarFinalizacaoEmprestimo() {
		console.log('Iniciando confirmação de finalização...');
		
		// Obter valores dos campos
		const id = document.getElementById('emprestimoId')?.value;
		const kmDevolucaoInput = document.getElementById('kmDevolucao')?.value;
		const kmDevolucao = parseInt(kmDevolucaoInput);
		const dataDevolucao = document.getElementById('dataDevolucao')?.value;
		const horaDevolucao = document.getElementById('horaDevolucao')?.value;
		const observacoesDevolucao = document.getElementById('observacoesDevolucao')?.value;

		// Validações básicas
		if (!id) {
			this.mostrarMensagemModal('error', 'ID do empréstimo não encontrado!');
			return;
		}

		if (!kmDevolucaoInput || isNaN(kmDevolucao)) {
			this.mostrarMensagemModal('error', 'Informe um KM válido!');
			return;
		}

		if (!observacoesDevolucao) {
			this.mostrarMensagemModal('error', 'Informe as observações da devolução!');
			return;
		}

		// Buscar empréstimo original
		const emprestimo = this.emprestimos.find(e => e.id === id);
		if (!emprestimo) {
			this.mostrarMensagemModal('error', 'Empréstimo não encontrado!');
			return;
		}

		// Preparar dados para API
		const dadosDevolucao = {
			id: id,
			km_devolucao: kmDevolucao,
			data_devolucao: dataDevolucao || new Date().toISOString().split('T')[0],
			hora_devolucao: horaDevolucao || 
				`${new Date().getHours().toString().padStart(2, '0')}:${new Date().getMinutes().toString().padStart(2, '0')}`,
			observacoes: (emprestimo.observacoes || '') + 
						 `\n\n--- DEVOLUÇÃO ---\n` +
						 `Data: ${dataDevolucao || new Date().toISOString().split('T')[0]}\n` +
						 `Hora: ${horaDevolucao || `${new Date().getHours().toString().padStart(2, '0')}:${new Date().getMinutes().toString().padStart(2, '0')}`}\n` +
						 `KM: ${kmDevolucao}\n` +
						 `Observações: ${observacoesDevolucao || 'Nenhuma'}`
		};

		console.log('Enviando dados para API:', dadosDevolucao);

		// Mostrar loading
		this.mostrarMensagemModal('info', 'Processando...');

		try {
			const user = auth.getCurrentUser();
			
			// Primeiro, atualizar o empréstimo
			const response = await fetch(`${API_BASE_URL}?action=updateEmprestimo`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					'Authorization': `Bearer ${user?.token || ''}`
				},
				body: JSON.stringify({
					id: id,
					status: 'FINALIZADO',
					km_devolucao: kmDevolucao,
					data_devolucao: dataDevolucao || new Date().toISOString().split('T')[0],
					hora_devolucao: horaDevolucao || `${new Date().getHours().toString().padStart(2, '0')}:${new Date().getMinutes().toString().padStart(2, '0')}`,
					observacoes: dadosDevolucao.observacoes
				})
			});

			// Verificar se a resposta está OK
			if (!response.ok) {
				throw new Error(`Erro HTTP ${response.status}`);
			}

			// Ler resposta
			const result = await response.json();
			console.log('Resposta da API:', result);

			if (result.success) {
				// 1. Mostrar mensagem de sucesso
				this.mostrarMensagemModal('success', '✅ Empréstimo finalizado com sucesso!');
				
				// 2. Atualizar dados localmente
				const index = this.emprestimos.findIndex(e => e.id === id);
				if (index !== -1) {
					this.emprestimos[index] = {
						...this.emprestimos[index],
						status: 'FINALIZADO',
						km_devolucao: kmDevolucao,
						data_devolucao: dataDevolucao || new Date().toISOString().split('T')[0],
						hora_devolucao: horaDevolucao || `${new Date().getHours().toString().padStart(2, '0')}:${new Date().getMinutes().toString().padStart(2, '0')}`,
						observacoes: dadosDevolucao.observacoes
					};
				}

				// 3. Atualizar KM da viatura
				const viaturaIndex = this.viaturas.findIndex(v => v.id === emprestimo.viatura_id);
				if (viaturaIndex !== -1) {
					this.viaturas[viaturaIndex].km_atual = kmDevolucao;
					
					// Atualizar no banco também
					try {
						await fetch(`${API_BASE_URL}?action=updateViatura`, {
							method: 'POST',
							headers: {
								'Content-Type': 'application/json',
								'Authorization': `Bearer ${user?.token || ''}`
							},
							body: JSON.stringify({
								id: emprestimo.viatura_id,
								km_atual: parseInt(kmDevolucao)
							})
						});
					} catch (viaturaError) {
						console.error('Erro ao atualizar KM da viatura:', viaturaError);
					}
				}

				// 4. Fechar modal após 1.5 segundos
				setTimeout(() => {
					this.fecharModalFinalizar();
					
					// 5. Atualizar lista de empréstimos na página
					const listaContainer = document.getElementById('listaEmprestimos');
					if (listaContainer) {
						listaContainer.innerHTML = this.gerarListaEmprestimos();
						this.configurarEventListenersEmprestimos();
					}
					
					// 6. Mostrar notificação global
					this.mostrarNotificacaoGlobal('✅ Empréstimo finalizado com sucesso!', 'success');
					
				}, 1500);

			} else {
				this.mostrarMensagemModal('error', `❌ ${result.message || 'Erro ao finalizar empréstimo'}`);
			}

		} catch (error) {
			console.error('Erro ao finalizar empréstimo:', error);
			this.mostrarMensagemModal('error', `❌ Erro: ${error.message}`);
		}
	}

	// FUNÇÃO: Mostrar mensagem no modal de finalização
	mostrarMensagemModal(tipo, mensagem) {
		const msgDiv = document.getElementById('msgFinalizar');
		if (!msgDiv) return;
		
		msgDiv.textContent = mensagem;
		msgDiv.style.display = 'block';
		
		if (tipo === 'success') {
			msgDiv.style.background = '#d4edda';
			msgDiv.style.color = '#155724';
			msgDiv.style.border = '1px solid #c3e6cb';
		} else if (tipo === 'error') {
			msgDiv.style.background = '#f8d7da';
			msgDiv.style.color = '#721c24';
			msgDiv.style.border = '1px solid #f5c6cb';
		} else if (tipo === 'info') {
			msgDiv.style.background = '#d1ecf1';
			msgDiv.style.color = '#0c5460';
			msgDiv.style.border = '1px solid #bee5eb';
		} else if (tipo === 'warning') {
			msgDiv.style.background = '#fff3cd';
			msgDiv.style.color = '#856404';
			msgDiv.style.border = '1px solid #ffeaa7';
		}
		
		// Auto-ocultar após 5 segundos (exceto sucesso)
		if (tipo !== 'success') {
			setTimeout(() => {
				msgDiv.style.display = 'none';
			}, 5000);
		}
	}

	// FUNÇÃO: Fechar modal de finalização
	fecharModalFinalizar() {
		const modal = document.getElementById('modalFinalizarEmprestimo');
		if (modal) {
			modal.remove();
			console.log('Modal fechado com sucesso');
		}
		
		// Remover também qualquer overlay
		const overlay = document.querySelector('.modal-overlay');
		if (overlay) {
			overlay.remove();
		}
	}

	// FUNÇÃO: Mostrar notificação global
	mostrarNotificacaoGlobal(mensagem, tipo = 'info') {
		// Remover notificações antigas
		const notificacoesAntigas = document.querySelectorAll('.global-notification');
		notificacoesAntigas.forEach(n => n.remove());
		
		// Criar nova notificação
		const notification = document.createElement('div');
		notification.className = `global-notification notification-${tipo}`;
		notification.innerHTML = `
			<div class="notification-content">
				<span>${mensagem}</span>
				<button class="notification-close">×</button>
			</div>
		`;
		
		// Estilos
		notification.style.cssText = `
			position: fixed;
			top: 20px;
			right: 20px;
			padding: 15px 20px;
			border-radius: 8px;
			color: white;
			font-weight: 500;
			z-index: 99999;
			min-width: 300px;
			max-width: 500px;
			box-shadow: 0 4px 12px rgba(0,0,0,0.15);
			animation: slideInRight 0.3s ease-out;
		`;
		
		if (tipo === 'success') {
			notification.style.background = '#2e7d32';
		} else if (tipo === 'error') {
			notification.style.background = '#c62828';
		} else if (tipo === 'warning') {
			notification.style.background = '#f57c00';
		} else if (tipo === 'info') {
			notification.style.background = '#1976d2';
		}
		
		// Adicionar estilos de animação se não existirem
		if (!document.getElementById('notification-styles')) {
			const style = document.createElement('style');
			style.id = 'notification-styles';
			style.textContent = `
				@keyframes slideInRight {
					from { transform: translateX(100%); opacity: 0; }
					to { transform: translateX(0); opacity: 1; }
				}
				.notification-close {
					background: none;
					border: none;
					color: white;
					font-size: 20px;
					cursor: pointer;
					margin-left: 15px;
					padding: 0;
				}
			`;
			document.head.appendChild(style);
		}
		
		// Adicionar evento de fechar
		notification.querySelector('.notification-close').addEventListener('click', () => {
			notification.remove();
		});
		
		// Adicionar ao documento
		document.body.appendChild(notification);
		
		// Remover automaticamente após 5 segundos
		setTimeout(() => {
			if (notification.parentNode) {
				notification.style.animation = 'slideInRight 0.3s ease-out reverse';
				setTimeout(() => notification.remove(), 300);
			}
		}, 5000);
	}

	// FUNÇÃO AUXILIAR: Mostrar mensagem de empréstimo
	mostrarMensagemEmprestimo(tipo, mensagem) {
		const errorDiv = document.getElementById('emprestimoError');
		const successDiv = document.getElementById('emprestimoSuccess');
		
		if (tipo === 'error') {
			errorDiv.textContent = mensagem;
			errorDiv.style.display = 'block';
			successDiv.style.display = 'none';
			
			// Auto-ocultar após 10 segundos
			setTimeout(() => {
				errorDiv.style.display = 'none';
			}, 10000);
		} else {
			successDiv.textContent = mensagem;
			successDiv.style.display = 'block';
			errorDiv.style.display = 'none';
			
			// Auto-ocultar após 5 segundos
			setTimeout(() => {
				successDiv.style.display = 'none';
			}, 5000);
		}
	}

	//################################################################################################
	// FIM DOS METODOS DE EMPRESTIMO
	//################################################################################################
	
	
	
	
	
	
	
	
	

	// FUNÇÃO AUXILIAR: Mostrar notificação global
	showNotification(message, type = 'info') {
		// Criar elemento de notificação
		const notification = document.createElement('div');
		notification.className = `notification notification-${type}`;
		notification.innerHTML = `
			<div class="notification-content">
				<span>${message}</span>
				<button onclick="this.parentElement.parentElement.remove()">×</button>
			</div>
		`;
		
		// Estilos da notificação
		notification.style.cssText = `
			position: fixed;
			top: 20px;
			right: 20px;
			padding: 15px 20px;
			border-radius: 6px;
			color: white;
			font-weight: 500;
			z-index: 99999;
			min-width: 300px;
			max-width: 500px;
			box-shadow: 0 4px 12px rgba(0,0,0,0.15);
			animation: slideIn 0.3s ease-out;
		`;
		
		if (type === 'success') {
			notification.style.background = '#2e7d32';
		} else if (type === 'error') {
			notification.style.background = '#c62828';
		} else if (type === 'info') {
			notification.style.background = '#1565c0';
		}
		
		// Adicionar ao documento
		document.body.appendChild(notification);
		
		// Remover automaticamente após 5 segundos
		setTimeout(() => {
			if (notification.parentNode) {
				notification.remove();
			}
		}, 5000);
	}

	// FUNÇÃO: Fechar modal de finalização
	fecharModalFinalizar() {
		const modal = document.getElementById('modalFinalizarEmprestimo');
		if (modal) {
			modal.remove();
		}
	}

	// FUNÇÃO AUXILIAR: Mostrar mensagem no modal
	mostrarMensagemModal(tipo, mensagem) {
		const msgDiv = document.getElementById('msgFinalizar');
		if (msgDiv) {
			msgDiv.textContent = mensagem;
			msgDiv.style.display = 'block';
			msgDiv.style.padding = '10px';
			msgDiv.style.borderRadius = '4px';
			msgDiv.style.margin = '10px 0';
			
			switch(tipo) {
				case 'error':
					msgDiv.style.background = '#fee';
					msgDiv.style.color = '#c00';
					msgDiv.style.border = '1px solid #fcc';
					break;
				case 'success':
					msgDiv.style.background = '#dfd';
					msgDiv.style.color = '#080';
					msgDiv.style.border = '1px solid #afa';
					break;
				case 'info':
					msgDiv.style.background = '#e8f4fd';
					msgDiv.style.color = '#004085';
					msgDiv.style.border = '1px solid #b8daff';
					break;
			}
			
			// Auto-ocultar após 5 segundos
			if (tipo !== 'info') {
				setTimeout(() => {
					msgDiv.style.display = 'none';
				}, 5000);
			}
		}
	}

	// NO configurarEventListenersEmprestimos() - CORREÇÃO FINAL
// FUNÇÃO: Configurar event listeners para os botões de empréstimo - VERSÃO COM LOGS
// FUNÇÃO: Configurar event listeners usando EVENT DELEGATION
	configurarEventListenersEmprestimos() {
		console.log('Configurando event listeners usando event delegation...');
		
		// Usar event delegation para lidar com cliques na tabela
		const listaEmprestimos = document.getElementById('listaEmprestimos');
		if (!listaEmprestimos) {
			console.error('Elemento #listaEmprestimos não encontrado!');
			return;
		}
		
		// Remover event listeners antigos se existirem
		listaEmprestimos.removeEventListener('click', this.handleEmprestimoClick);
		
		// Criar handler de clique
		this.handleEmprestimoClick = (event) => {
			const target = event.target;
			
			// Verificar se o clique foi em um botão ou em um elemento dentro do botão
			const button = target.closest('.btn-icon');
			if (!button) return;
			
			event.preventDefault();
			event.stopPropagation();
			
			const id = button.getAttribute('data-id');
			if (!id) {
				console.error('Botão sem data-id:', button);
				return;
			}
			
			console.log('Botão clicado via delegation:', button.className, 'ID:', id);
			
			// Determinar qual função chamar baseado na classe do botão
			if (button.classList.contains('btn-view')) {
				console.log('Chamando verDetalhesEmprestimo');
				this.verDetalhesEmprestimo(id);
			} 
			else if (button.classList.contains('btn-edit')) {
				console.log('Chamando editarEmprestimo');
				this.editarEmprestimo(id);
			} 
			else if (button.classList.contains('btn-delete')) {
				console.log('Chamando excluirEmprestimo');
				this.excluirEmprestimo(id);
			} 
			else if (button.classList.contains('btn-success')) {
				console.log('Chamando finalizarEmprestimo');
				this.finalizarEmprestimo(id);
			} else {
				console.warn('Botão clicado não reconhecido:', button.className);
			}
		};
		
		// Adicionar event listener ao elemento pai (usa event delegation)
		listaEmprestimos.addEventListener('click', this.handleEmprestimoClick.bind(this));
		console.log('Event delegation configurado com sucesso para a tabela de empréstimos');
	}

	// FUNÇÃO: Confirmar finalização do empréstimo
	async finalizarEmprestimoConfirmar() {
		try {
			console.log('Iniciando confirmação de finalização...');
			
			const id = document.getElementById('emprestimoId').value;
			const kmDevolucaoInput = document.getElementById('kmDevolucao');
			const kmDevolucao = kmDevolucaoInput ? parseInt(kmDevolucaoInput.value) : null;
			const dataDevolucao = document.getElementById('dataDevolucao')?.value;
			const horaDevolucao = document.getElementById('horaDevolucao')?.value;
			const observacoes = document.getElementById('observacoesDevolucao')?.value;

			console.log('Dados coletados:', { id, kmDevolucao, dataDevolucao, horaDevolucao, observacoes });

			// Validar hora
			if (horaDevolucao) {
				const validacaoHora = this.validarHora(horaDevolucao);
				if (!validacaoHora.valido) {
					this.mostrarMensagemFinalizar('error', validacaoHora.mensagem);
					return;
				}
			}

			// Buscar empréstimo para validar KM
			const emprestimo = this.emprestimos.find(e => e.id === id);
			if (!emprestimo) {
				this.mostrarMensagemFinalizar('error', 'Empréstimo não encontrado!');
				return;
			}

			// Validar KM
			if (!kmDevolucao || isNaN(kmDevolucao)) {
				this.mostrarMensagemFinalizar('error', 'Informe um KM válido!');
				return;
			}

			if (kmDevolucao < (emprestimo.km_inicial || 0)) {
				this.mostrarMensagemFinalizar('error', `KM de devolução (${kmDevolucao}) não pode ser menor que KM inicial (${emprestimo.km_inicial || 0})!`);
				return;
			}

			// Preparar dados para API
			const dadosDevolucao = {
				id: id,
				km_devolucao: kmDevolucao,
				data_devolucao: dataDevolucao || new Date().toISOString().split('T')[0],
				hora_devolucao: horaDevolucao || `${new Date().getHours().toString().padStart(2, '0')}:${new Date().getMinutes().toString().padStart(2, '0')}`,
				observacoes: observacoes || ''
			};

			console.log('Enviando dados para API:', dadosDevolucao);

			// Mostrar loading
			this.mostrarMensagemFinalizar('info', 'Processando...');

			// Chamar API com timeout
			const controller = new AbortController();
			const timeoutId = setTimeout(() => controller.abort(), 10000);

			try {
				const response = await fetch(`${API_BASE_URL}?action=finalizarEmprestimo`, {
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
						'Authorization': `Bearer ${auth.getCurrentUser()?.token || ''}`
					},
					body: JSON.stringify(dadosDevolucao),
					signal: controller.signal
				});

				clearTimeout(timeoutId);

				// Verificar se a resposta é válida
				if (!response.ok) {
					throw new Error(`HTTP ${response.status}: ${response.statusText}`);
				}

				// Tentar parsear JSON
				const responseText = await response.text();
				console.log('Resposta bruta da API:', responseText);

				let result;
				try {
					result = JSON.parse(responseText);
				} catch (e) {
					console.error('Erro ao parsear JSON:', e);
					throw new Error('Resposta inválida da API. Contate o administrador.');
				}

				console.log('Resposta parseada da API:', result);

				if (result.success) {
					this.mostrarMensagemFinalizar('success', 'Empréstimo finalizado com sucesso!');
					
					// Atualizar localmente
					const index = this.emprestimos.findIndex(e => e.id === id);
					if (index !== -1) {
						this.emprestimos[index] = {
							...this.emprestimos[index],
							km_devolucao: kmDevolucao,
							data_devolucao: dadosDevolucao.data_devolucao,
							hora_devolucao: dadosDevolucao.hora_devolucao,
							observacoes_devolucao: observacoes,
							status: 'FINALIZADO',
							updated_at: new Date().toISOString()
						};
					}

					// Atualizar KM da viatura localmente
					const viaturaId = emprestimo.viatura_id;
					const viaturaIndex = this.viaturas.findIndex(v => v.id === viaturaId);
					if (viaturaIndex !== -1) {
						this.viaturas[viaturaIndex].km_atual = kmDevolucao;
						console.log(`✅ KM da viatura atualizado localmente para: ${kmDevolucao}`);
					}

					// Fechar modal após 2 segundos
					setTimeout(() => {
						this.fecharModalFinalizar();
						
						// Atualizar lista de empréstimos
						if (document.getElementById('listaEmprestimos')) {
							document.getElementById('listaEmprestimos').innerHTML = this.gerarListaEmprestimos();
							// Reconfigurar event listeners
							setTimeout(() => this.configurarEventListenersEmprestimos(), 100);
						}
						
						alert('✅ Empréstimo finalizado com sucesso! KM da viatura atualizado.');
					}, 2000);

				} else {
					this.mostrarMensagemFinalizar('error', result.message || 'Erro ao finalizar empréstimo');
				}

			} catch (fetchError) {
				if (fetchError.name === 'AbortError') {
					throw new Error('Tempo limite excedido. Verifique sua conexão.');
				}
				throw fetchError;
			}

		} catch (error) {
			console.error('Erro ao confirmar finalização:', error);
			this.mostrarMensagemFinalizar('error', 'Erro: ' + error.message);
		}
	}
	
	fecharModalFinalizar() {
		try {
			const modal = document.getElementById('modalFinalizarEmprestimo');
			if (modal) {
				modal.remove();
				console.log('Modal fechado com sucesso');
			} else {
				console.log('Modal não encontrado para fechar');
			}
		} catch (error) {
			console.error('Erro ao fechar modal:', error);
		}
	}
	

	// FUNÇÃO AUXILIAR: Mostrar mensagens no modal de finalização
	mostrarMensagemFinalizar(type, message) {
		const errorDiv = document.getElementById('finalizarError');
		if (errorDiv) {
			errorDiv.textContent = message;
			errorDiv.style.display = 'block';
			errorDiv.style.backgroundColor = type === 'error' ? '#fee' : '#dfd';
			errorDiv.style.color = type === 'error' ? '#c00' : '#080';
			
			// Auto-esconder após 5 segundos
			setTimeout(() => {
				errorDiv.style.display = 'none';
			}, 5000);
		} else {
			alert(message);
		}
	}

    configurarMascarasEmprestimo() {
        // Máscara para CPF no empréstimo
        const cpfInput = document.getElementById('emprestimoCPF');
        if (cpfInput) {
            cpfInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length > 3) {
                    value = value.replace(/^(\d{3})(\d)/, '$1.$2');
                }
                if (value.length > 6) {
                    value = value.replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3');
                }
                if (value.length > 9) {
                    value = value.replace(/^(\d{3})\.(\d{3})\.(\d{3})(\d)/, '$1.$2.$3-$4');
                }
                e.target.value = value.substring(0, 14);
            });
        }

        // Máscara para telefone no empréstimo
        const telefoneInput = document.getElementById('emprestimoTelefone');
        if (telefoneInput) {
            telefoneInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                
                // Formato: (81) 99999-9999
                if (value.length <= 11) {
                    if (value.length > 0) {
                        value = value.replace(/^(\d{0,2})/, '($1');
                    }
                    if (value.length > 3) {
                        value = value.replace(/^\((\d{2})(\d)/, '($1) $2');
                    }
                    if (value.length > 10) {
                        value = value.replace(/(\d{5})(\d)/, '$1-$2');
                    }
                }
                e.target.value = value.substring(0, 15);
            });
        }
    }
    //###############################################################################################
	//## AQUI COMEÇA A PAGINA DE VIATURAS ATIVAS
	//###############################################################################################
	
	// FUNÇÃO MODIFICADA: Carregar página de Viaturas Ativas - VERSÃO OTIMIZADA COM CAMPO DE BUSCA
	async loadViaturasAtivasPage(container) {
		const hoje = this.obterDataAtualFormatada();
		
		container.innerHTML = `
			<div class="page-content fade-in">
				<div class="form-section">
					<h2>📊 Relatório de Viaturas Ativas</h2>
					
					<div class="filtros-container">
						<div class="form-row">
							<div class="form-group">
								<label for="filtroPeriodo">Período</label>
								<select id="filtroPeriodo" class="filter-select">
									<option value="hoje">Hoje</option>
									<option value="ontem">Ontem</option>
									<option value="semana">Esta Semana</option>
									<option value="mes">Este Mês</option>
									<option value="ano">Este Ano</option>
									<option value="especifico">Data Específica</option>
									<option value="todos">Todos os Registros</option>
								</select>
							</div>
							<div class="form-group" id="dataEspecificaContainer" style="display: none;">
								<label for="filtroDataEspecifica">Data Específica</label>
								<input type="date" id="filtroDataEspecifica" value="${hoje}" class="filter-select">
							</div>
							<div class="form-group">
								<label for="filtroStatus">Status</label>
								<select id="filtroStatus" class="filter-select">
									<option value="ativas">Viaturas Ativas</option>
									<option value="inativas">Viaturas Não Ativadas</option>
									<option value="todas">Todas as Viaturas</option>
								</select>
							</div>
						</div>
						
						<!-- CAMPO DE BUSCA ADICIONADO AQUI -->
						<div class="form-row">
							<div class="form-group full-width">
								<input type="text" id="filtroBuscaViaturasAtivas" 
									   placeholder="Buscar por patrimônio, placa, motorista ou matrícula..." 
									   class="search-input">
							</div>
						</div>
						
						<div class="form-row">
							<div class="form-group full-width">
								<div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
									<button type="button" class="btn-primary" onclick="frotaSystem.filtrarViaturasAtivas()">
										<span class="btn-icon">🔍</span>
										Aplicar Filtros
									</button>
									<button type="button" class="btn-secondary" onclick="frotaSystem.exportarRelatorio('pdf')">
										<span class="btn-icon">📄</span>
										Exportar PDF
									</button>
									<!-- NOVO BOTÃO: Gerar Mapa da Viatura -->
									<button type="button" class="btn-secondary" onclick="frotaSystem.gerarMapaViatura()">
										<span class="btn-icon">🗺️</span>
										Gerar Mapa da Viatura
									</button>
									<button type="button" class="btn-secondary" onclick="frotaSystem.limparFiltrosViaturasAtivas()">
										<span class="btn-icon">🗑️</span>
										Limpar Filtros
									</button>
								</div>
							</div>
						</div>
					</div>

					<div class="resumo-cards">
						<div class="cards-grid">
							<div class="card">
								<h3>Viaturas Ativas Agora</h3>
								<p class="numero-viaturas">${(await this.obterViaturasAtivasHoje()).length}</p>
							</div>
							<div class="card">
								<h3>Viaturas Não Ativadas</h3>
								<p class="numero-inativas">${(await this.obterViaturasNaoAtivadasHoje()).length}</p>
							</div>
							<div class="card">
								<h3>Total de Registros</h3>
								<p class="total-registros">${this.registrosUso.length}</p>
							</div>
						</div>
					</div>

					<!-- Tabela Otimizada -->
					<div class="table-container-optimized">
						<table class="data-table-optimized" id="tabelaViaturasAtivas">
							<thead>
								<tr>
									<th>Data</th>
									<th style="white-space: normal; line-height: 1.2; padding: 8px 4px;">Hora<br>Saída</th>
									<th>Viatura</th>
									<th style="white-space: normal; line-height: 1.2; padding: 8px 4px;">Motorista<br>Matrícula/CPF</th>
									<th style="white-space: normal; line-height: 1.2; padding: 8px 4px;">Emprego<br>Missão</th>
									<th style="white-space: normal; line-height: 1.2; padding: 8px 4px;">KM<br>Inicial</th>
									<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">KM<br>Final</th>
									<th>Status</th>
									<th>Ações</th>
								</tr>
							</thead>
							<tbody id="listaViaturasAtivas">
								${await this.gerarListaViaturasAtivasOtimizada('hoje', 'ativas')}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		`;

		// Configurar eventos dos filtros
		document.getElementById('filtroPeriodo').addEventListener('change', (e) => {
			const dataEspecificaContainer = document.getElementById('dataEspecificaContainer');
			if (e.target.value === 'especifico') {
				dataEspecificaContainer.style.display = 'block';
			} else {
				dataEspecificaContainer.style.display = 'none';
			}
		});

		// Configurar busca em tempo real
		document.getElementById('filtroBuscaViaturasAtivas').addEventListener('input', (e) => {
			this.filtrarViaturasAtivas();
		});

		// Configurar tooltips para células com texto truncado
		setTimeout(() => {
			const cells = document.querySelectorAll('.data-table-optimized td');
			cells.forEach(cell => {
				if (cell.scrollWidth > cell.clientWidth) {
					cell.setAttribute('title', cell.textContent);
				}
			});
		}, 100);
	}
// FUNÇÃO MODIFICADA: Obter viaturas ativas hoje
    async obterViaturasAtivasHoje() {
        const hoje = this.obterDataAtualFormatada();
        return this.registrosUso.filter(registro => 
            registro.data_inicial === hoje && !registro.km_final
        );
    }
	


	// FUNÇÃO CORRIGIDA: Gerar lista de viaturas ativas otimizada
	async gerarListaViaturasAtivasOtimizada(periodo = 'hoje', status = 'ativas') {
		let registrosFiltrados = [];
		const hoje = new Date();
		
		switch (periodo) {
			case 'hoje':
				const hojeStr = this.obterDataAtualFormatada();
				registrosFiltrados = this.registrosUso.filter(registro => 
					registro.data_inicial === hojeStr
				);
				break;
			case 'ontem':
				const ontem = new Date(hoje);
				ontem.setDate(hoje.getDate() - 1);
				const ontemStr = this.formatarDataParaYYYYMMDD(ontem);
				registrosFiltrados = this.registrosUso.filter(registro => 
					registro.data_inicial === ontemStr
				);
				break;
			case 'semana':
				const inicioSemana = new Date(hoje);
				inicioSemana.setDate(hoje.getDate() - hoje.getDay());
				registrosFiltrados = this.registrosUso.filter(registro => 
					new Date(registro.data_inicial) >= inicioSemana
				);
				break;
			case 'mes':
				const inicioMes = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
				registrosFiltrados = this.registrosUso.filter(registro => 
					new Date(registro.data_inicial) >= inicioMes
				);
				break;
			case 'ano':
				const inicioAno = new Date(hoje.getFullYear(), 0, 1);
				registrosFiltrados = this.registrosUso.filter(registro => 
					new Date(registro.data_inicial) >= inicioAno
				);
				break;
			case 'especifico':
				break;
			case 'todos':
				registrosFiltrados = [...this.registrosUso];
				break;
			default:
				registrosFiltrados = this.registrosUso.filter(registro => 
					registro.data_inicial === periodo
				);
		}
		
		// Ordenar por data mais recente
		registrosFiltrados.sort((a, b) => new Date(b.data_inicial) - new Date(a.data_inicial));
		
		if (status === 'inativas') {
			const viaturasAtivas = registrosFiltrados.map(v => v.viatura_id);
			const viaturasNaoAtivadas = this.viaturas.filter(viatura => 
				viatura.status === 'ATIVA' && !viaturasAtivas.includes(viatura.id)
			);
			
			return viaturasNaoAtivadas.map(viatura => {
				const viaturaText = `${viatura.patrimonio} - ${viatura.placa}`;
				return `
					<tr>
						<td title="${this.formatarDataSemFuso(registro.data_inicial)}">
							${this.formatarDataSemFuso(registro.data_inicial)}
						</td>
						<td>-</td>
						<td title="${viaturaText}">${viaturaText}</td>
						<td colspan="4" style="text-align: center; color: #666;">- NÃO ATIVADA -</td>
						<td>-</td>
						<td>-</td>
						<td>
							<span class="status-badge-compact status-nao-ativada">Não Ativada</span>
						</td>
						<td>-</td>
					</tr>
				`;
			}).join('');
		}
		
		// VERIFICAÇÃO DE SEGURANÇA - se não há registros
		if (registrosFiltrados.length === 0) {
			return `
				<tr>
					<td colspan="9" style="text-align: center; padding: 2rem; color: #666;">
						Nenhum registro encontrado para o período selecionado
					</td>
				</tr>
			`;
		}
		
		return registrosFiltrados.map(registro => {
			const viatura = this.viaturas.find(v => v.id === registro.viatura_id);
			const placa = viatura ? viatura.placa : 'N/E';
			const viaturaText = `${viatura?.patrimonio || 'N/E'} - ${placa}`;
			
			// CORREÇÃO: Buscar dados completos do motorista
			let motorista = null;
			let matricula = 'N/E';
			let cpf = 'N/E';
			let motoristaText = 'N/E';
			
			try {
				motorista = this.motoristas.find(m => m.id === registro.motorista_id);
				if (motorista) {
					matricula = motorista.matricula || 'N/E';
					cpf = motorista.cpf || 'N/E';
					const graduacao = motorista.graduacao || '';
					const nomeGuerra = motorista.nome_guerra || motorista.nomeGuerra || '';
					motoristaText = `${graduacao} ${nomeGuerra}`.trim();
				}
			} catch (error) {
				console.error('Erro ao obter dados do motorista:', error);
			}
			
			const motoristaDisplay = motoristaText.length > 20 ? 
				motoristaText.substring(0, 17) + '...' : motoristaText;
			const missaoText = registro.emprego_missao && registro.emprego_missao.length > 25 ? 
				registro.emprego_missao.substring(0, 22) + '...' : (registro.emprego_missao || 'N/E');
			
			return `
				<tr>
					<td title="${this.formatarDataDoBanco(registro.data_inicial)}">
						${this.formatarDataDoBanco(registro.data_inicial).split('/').map((v, i) => i === 2 ? v.slice(-2) : v).join('/')}
					</td>
					<td>${registro.hora_inicial}</td>
					<td title="${viaturaText}">${viaturaText}</td>
					<td title="${motoristaText} - ${matricula} - ${cpf}">
						<div style="display: flex; flex-direction: column;">
							<strong>${motoristaText}</strong>
							<small style="color: #666; font-size: 0.8em;">
								Matrícula: ${matricula}<br>
								CPF: ${cpf}
							</small>
						</div>
					</td>
					<td title="${registro.emprego_missao || 'N/E'}">${missaoText}</td>
					<td>${registro.km_inicial}</td>
					<td>${registro.km_final || '-'}</td>
					<td>
						<span class="status-badge-compact ${registro.km_final ? 'status-finalizada' : 'status-ativo'}">
							${registro.km_final ? 'Finalizada' : 'Em Andamento'}
						</span>
					</td>
					<td>
						<button class="btn-action btn-view" onclick="frotaSystem.verDetalhesRegistro('${registro.id}')" title="Ver detalhes completos">
							📋
						</button>
					</td>
				</tr>
			`;
		}).join('');
	}

    // FUNÇÃO MODIFICADA: Obter placa da viatura pelo patrimônio
    obterPlacaViatura(patrimonio) {
        const viatura = this.viaturas.find(v => v.patrimonio === patrimonio);
        return viatura ? viatura.placa : 'N/E';
    }

	// FUNÇÃO AUXILIAR: Filtrar linhas por busca
	async filtrarPorBusca(listaHTML, busca) {
		const tempDiv = document.createElement('div');
		tempDiv.innerHTML = `<table><tbody>${listaHTML}</tbody></table>`;
		const linhas = tempDiv.querySelectorAll('tbody tr');
		
		const linhasFiltradas = [];
		
		linhas.forEach(linha => {
			const textoLinha = linha.textContent.toLowerCase();
			const textoCelulas = Array.from(linha.querySelectorAll('td')).map(td => td.textContent.toLowerCase());
			
			// Verificar se a busca corresponde a qualquer parte do texto
			const corresponde = textoLinha.includes(busca) || 
							   textoCelulas.some(texto => texto.includes(busca));
			
			if (corresponde) {
				linhasFiltradas.push(linha.outerHTML);
			}
		});
		
		return linhasFiltradas;
	}

	// FUNÇÃO CORRIGIDA: Atualizar contadores baseado nos resultados filtrados
	async atualizarContadoresViaturasFiltradas(listaHTML) {
		try {
			// Analisar HTML para contar linhas
			const tempDiv = document.createElement('div');
			tempDiv.innerHTML = `<table><tbody>${listaHTML}</tbody></table>`;
			const linhas = tempDiv.querySelectorAll('tbody tr');
			
			let viaturasAtivasCount = 0;
			let viaturasInativasCount = 0;
			let registrosAtivosCount = 0;
			let registrosFinalizadosCount = 0;
			
			linhas.forEach(linha => {
				const textoLinha = linha.textContent.toLowerCase();
				
				// Verificar se é uma linha de viatura não ativada
				if (textoLinha.includes('não ativada')) {
					viaturasInativasCount++;
				} 
				// Verificar se é uma linha de registro válida (não é mensagem de erro)
				else if (!textoLinha.includes('nenhum registro') && 
						 !textoLinha.includes('colspan') &&
						 !textoLinha.includes('encontrado para a busca')) {
					
					// Verificar se está finalizada ou em andamento
					if (textoLinha.includes('finalizada')) {
						registrosFinalizadosCount++;
					} else if (textoLinha.includes('em andamento')) {
						registrosAtivosCount++;
					}
					
					viaturasAtivasCount++;
				}
			});
			
			// Atualizar os elementos DOM
			const numeroViaturasElement = document.querySelector('.numero-viaturas');
			const numeroInativasElement = document.querySelector('.numero-inativas');
			const totalRegistrosElement = document.querySelector('.total-registros');
			
			if (numeroViaturasElement) {
				numeroViaturasElement.textContent = viaturasAtivasCount;
			}
			
			if (numeroInativasElement) {
				numeroInativasElement.textContent = viaturasInativasCount;
			}
			
			if (totalRegistrosElement) {
				totalRegistrosElement.textContent = viaturasAtivasCount + viaturasInativasCount;
			}
			
		} catch (error) {
			console.error('Erro ao atualizar contadores:', error);
		}
	}

	// FUNÇÃO: Limpar filtros
	limparFiltrosViaturasAtivas() {
		try {
			document.getElementById('filtroPeriodo').value = 'hoje';
			document.getElementById('filtroStatus').value = 'ativas';
			document.getElementById('filtroBuscaViaturasAtivas').value = '';
			
			const dataEspecificaContainer = document.getElementById('dataEspecificaContainer');
			if (dataEspecificaContainer) {
				dataEspecificaContainer.style.display = 'none';
			}
			
			this.filtrarViaturasAtivas();
			
			// Feedback visual
			const buscaInput = document.getElementById('filtroBuscaViaturasAtivas');
			buscaInput.focus();
			buscaInput.blur();
			
		} catch (error) {
			console.error('Erro ao limpar filtros:', error);
		}
	}

	// FUNÇÃO AUXILIAR: Atualizar contadores básicos
	async atualizarContadoresViaturas() {
		try {
			const viaturasAtivas = (await this.obterViaturasAtivasHoje()).length;
			const viaturasInativas = (await this.obterViaturasNaoAtivadasHoje()).length;
			
			const numeroViaturasElement = document.querySelector('.numero-viaturas');
			const numeroInativasElement = document.querySelector('.numero-inativas');
			const totalRegistrosElement = document.querySelector('.total-registros');
			
			if (numeroViaturasElement) {
				numeroViaturasElement.textContent = viaturasAtivas;
			}
			
			if (numeroInativasElement) {
				numeroInativasElement.textContent = viaturasInativas;
			}
			
			if (totalRegistrosElement) {
				totalRegistrosElement.textContent = this.registrosUso.length;
			}
			
		} catch (error) {
			console.error('Erro ao atualizar contadores:', error);
		}
	}

	// FUNÇÃO CORRIGIDA: Ver detalhes completos do registro
	async verDetalhesRegistro(registroId) {
		const registro = this.registrosUso.find(r => r.id === registroId);
		if (!registro) {
			alert('Registro não encontrado!');
			return;
		}

		const viatura = this.viaturas.find(v => v.id === registro.viatura_id);
		const motorista = this.motoristas.find(m => m.id === registro.motorista_id);

		// NOVA FUNÇÃO: Formatar data EXATAMENTE como está no banco
		const formatarDataDoBanco = (dataString) => {
			if (!dataString) return 'Em andamento';
			
			// Se já está no formato YYYY-MM-DD do banco, converter para DD/MM/YYYY para exibição
			if (typeof dataString === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dataString)) {
				const [ano, mes, dia] = dataString.split('-');
				return `${dia}/${mes}/${ano}`;
			}
			
			// Se já está no formato DD/MM/YYYY, retornar como está
			if (typeof dataString === 'string' && /^\d{2}\/\d{2}\/\d{4}$/.test(dataString)) {
				return dataString;
			}
			
			// Para qualquer outro formato, retornar a string original
			return String(dataString);
		};

		// Criar uma nova aba com os detalhes completos
		const novaAba = window.open('', '_blank');
		novaAba.document.write(`
			<!DOCTYPE html>
			<html lang="pt-BR">
			<head>
				<meta charset="UTF-8">
				<meta name="viewport" content="width=device-width, initial-scale=1.0">
				<title>Detalhes do Registro - ${viatura?.patrimonio || 'N/E'}</title>
				<style>
					body {
						font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
						line-height: 1.6;
						color: #333;
						background-color: #f8f9fa;
						margin: 0;
						padding: 20px;
					}
					.container {
						max-width: 800px;
						margin: 0 auto;
						background: white;
						padding: 2rem;
						border-radius: 12px;
						box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
					}
					h1 {
						color: #1e3c72;
						margin-bottom: 1.5rem;
						text-align: center;
						border-bottom: 2px solid #f0f0f0;
						padding-bottom: 0.5rem;
					}
					.section {
						margin-bottom: 2rem;
						padding: 1.5rem;
						background: #f8f9fa;
						border-radius: 8px;
						border-left: 4px solid #1e3c72;
					}
					.section h2 {
						color: #1e3c72;
						margin-top: 0;
						margin-bottom: 1rem;
						font-size: 1.2rem;
					}
					.info-grid {
						display: grid;
						grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
						gap: 1rem;
					}
					.info-item {
						display: flex;
						flex-direction: column;
					}
					.info-label {
						font-weight: 600;
						color: #666;
						font-size: 0.9rem;
						margin-bottom: 0.25rem;
					}
					.info-value {
						font-size: 1rem;
						color: #333;
					}
					.data-original {
						background: #f0f8ff;
						padding: 4px 8px;
						border-radius: 4px;
						font-family: monospace;
						font-size: 0.9rem;
						margin-top: 4px;
						color: #666;
						border-left: 3px solid #1e3c72;
					}
					.status-badge {
						padding: 0.25rem 0.5rem;
						border-radius: 12px;
						font-size: 0.8rem;
						font-weight: 500;
						display: inline-block;
					}
					.status-ativo {
						background: #d1fae5;
						color: #065f46;
					}
					.status-finalizada {
						background: #e8f5e8;
						color: #2e7d32;
					}
					.print-btn {
						background: #1e3c72;
						color: white;
						border: none;
						padding: 12px 24px;
						border-radius: 8px;
						cursor: pointer;
						font-size: 1rem;
						margin-top: 1rem;
						display: block;
						width: 100%;
					}
					.print-btn:hover {
						background: #2a5298;
					}
					@media print {
						body { background: white; }
						.container { box-shadow: none; }
						.print-btn { display: none; }
					}
				</style>
			</head>
			<body>
				<div class="container">
					<h1>📋 Detalhes Completos do Registro</h1>
					
					<div class="section">
						<h2>👤 Dados do Motorista</h2>
						<div class="info-grid">
							<div class="info-item">
								<span class="info-label">Graduação</span>
								<span class="info-value">${motorista?.graduacao || 'N/E'}</span>
							</div>
							<div class="info-item">
								<span class="info-label">Matrícula</span>
								<span class="info-value">${motorista?.matricula || 'N/E'}</span>
							</div>
							<div class="info-item">
								<span class="info-label">CPF</span>
								<span class="info-value">${motorista?.cpf || 'N/E'}</span>
							</div>
							<div class="info-item">
								<span class="info-label">Nome Completo</span>
								<span class="info-value">${motorista?.nome_completo || 'N/E'}</span>
							</div>
						</div>
					</div>

					<div class="section">
						<h2>🚗 Dados da Viatura</h2>
						<div class="info-grid">
							<div class="info-item">
								<span class="info-label">Patrimônio</span>
								<span class="info-value">${viatura?.patrimonio || 'N/E'}</span>
							</div>
							<div class="info-item">
								<span class="info-label">Placa</span>
								<span class="info-value">${viatura?.placa || 'N/E'}</span>
							</div>
							<div class="info-item">
								<span class="info-label">Emprego/Missão</span>
								<span class="info-value">${registro.emprego_missao || 'N/E'}</span>
							</div>
						</div>
					</div>

					<div class="section">
						<h2>📅 Dados Iniciais do Serviço</h2>
						<div class="info-grid">
							<div class="info-item">
								<span class="info-label">Data</span>
								<span class="info-value">${formatarDataDoBanco(registro.data_inicial)}</span>
								<!-- COMENTADO: Exibição do valor original no banco -->
								<!-- <div class="data-original">
									Original no banco: ${registro.data_inicial || 'N/A'}
								</div> -->
							</div>
							<div class="info-item">
								<span class="info-label">Hora de Saída</span>
								<span class="info-value">${registro.hora_inicial}</span>
							</div>
							<div class="info-item">
								<span class="info-label">KM Inicial</span>
								<span class="info-value">${registro.km_inicial}</span>
							</div>
						</div>
					</div>

					<div class="section">
						<h2>🏁 Dados Finais do Serviço</h2>
						<div class="info-grid">
							<div class="info-item">
								<span class="info-label">Data de Retorno</span>
								<span class="info-value">${formatarDataDoBanco(registro.data_final)}</span>
								<!-- COMENTADO: Exibição do valor original no banco -->
								<!-- <div class="data-original">
									Original no banco: ${registro.data_final || 'N/A'}
								</div> -->
							</div>
							<div class="info-item">
								<span class="info-label">Hora de Retorno</span>
								<span class="info-value">${registro.hora_final || 'Em andamento'}</span>
							</div>
							<div class="info-item">
								<span class="info-label">KM Final</span>
								<span class="info-value">${registro.km_final || 'Em andamento'}</span>
							</div>
						</div>
					</div>

					${registro.observacoes ? `
					<div class="section">
						<h2>📝 Observações</h2>
						<div class="info-item">
							<span class="info-value">${registro.observacoes}</span>
						</div>
					</div>
					` : ''}

					<div class="section">
						<h2>📊 Status do Registro</h2>
						<div class="info-item">
							<span class="info-label">Status</span>
							<span class="status-badge ${registro.km_final ? 'status-finalizada' : 'status-ativo'}">
								${registro.km_final ? 'Missão Finalizada' : 'Em Andamento'}
							</span>
						</div>
					</div>

					<button class="print-btn" onclick="window.print()">🖨️ Imprimir Relatório</button>
				</div>
			</body>
			</html>
		`);
		novaAba.document.close();
	}

    // FUNÇÃO MODIFICADA: Exportar relatório
    async exportarRelatorio(tipo) {
        const nomeArquivo = `Relatorio_Viaturas_Ativas_${this.obterDataAtualFormatada()}`;

        if (tipo === 'pdf') {
            await this.exportarParaPDF(null, nomeArquivo);
        } else if (tipo === 'excel') {
            const tabela = document.getElementById('tabelaViaturasAtivas');
            this.exportarParaExcel(tabela, nomeArquivo);
        }
    }
	
		// FUNÇÃO: Exportar relatório de avarias para PDF
	async exportarRelatorioAvarias(tipo) {
		const periodo = document.getElementById('filtroPeriodoAvarias').value;
		const status = document.getElementById('filtroStatusAvaria').value;
		const busca = document.getElementById('filtroBuscaAvarias').value;
		
		const periodoTexto = document.getElementById('filtroPeriodoAvarias').options[document.getElementById('filtroPeriodoAvarias').selectedIndex].text;
		const statusTexto = document.getElementById('filtroStatusAvaria').options[document.getElementById('filtroStatusAvaria').selectedIndex].text;
		
		// Obter avarias filtradas
		let avariasFiltradas = this.filtrarAvariasParaExport(periodo, status, busca);
		
		const nomeArquivo = `Relatorio_Avarias_${this.obterDataAtualFormatada()}`;
		
		if (tipo === 'pdf') {
			await this.exportarAvariasParaPDF(avariasFiltradas, periodoTexto, statusTexto, busca, nomeArquivo);
		}
	}
	
	// Adicionar esta função à classe FrotaSystem (em qualquer lugar apropriado):
	formatarDataParaYYYYMMDD(data) {
		const dataObj = data instanceof Date ? data : new Date(data);
		const ano = dataObj.getFullYear();
		const mes = String(dataObj.getMonth() + 1).padStart(2, '0');
		const dia = String(dataObj.getDate()).padStart(2, '0');
		return `${ano}-${mes}-${dia}`;
	}
	
	
	//#################################################################################
	//## AQUI ACABA AS FUNÇÕES REFERENTES A PAGINA DE VIATURAS ATIVAS
	//#################################################################################

	// FUNÇÃO AUXILIAR: Filtrar avarias para exportação
	filtrarAvariasParaExport(periodo, status, busca) {
		const hoje = new Date();
		let avariasFiltradas = this.avarias;

		// Filtrar por período
		if (periodo !== 'todos') {
			let dataFiltro;
			
			switch(periodo) {
				case 'hoje':
					const hojeStr = this.obterDataAtualFormatada();
					avariasFiltradas = avariasFiltradas.filter(avaria => avaria.data_verificacao === hojeStr);
					break;
				case 'ontem':
					const ontem = new Date(hoje);
					ontem.setDate(hoje.getDate() - 1);
					const ontemStr = this.formatarDataParaYYYYMMDD(ontem);
					avariasFiltradas = avariasFiltradas.filter(avaria => avaria.data_verificacao === ontemStr);
					break;
				case 'semana':
					const inicioSemana = new Date(hoje);
					inicioSemana.setDate(hoje.getDate() - hoje.getDay());
					avariasFiltradas = avariasFiltradas.filter(avaria => 
						new Date(avaria.data_verificacao) >= inicioSemana
					);
					break;
				case 'mes':
					const inicioMes = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
					avariasFiltradas = avariasFiltradas.filter(avaria => 
						new Date(avaria.data_verificacao) >= inicioMes
					);
					break;
				case 'especifico':
					const dataEspecifica = document.getElementById('filtroDataEspecificaAvarias')?.value;
					if (dataEspecifica) {
						avariasFiltradas = avariasFiltradas.filter(avaria => avaria.data_verificacao === dataEspecifica);
					}
					break;
			}
		}

		// Filtrar por status
		if (status !== 'todos') {
			avariasFiltradas = avariasFiltradas.filter(avaria => avaria.status === status);
		}

		// Filtrar por busca
		if (busca) {
			const buscaLower = busca.toLowerCase();
			avariasFiltradas = avariasFiltradas.filter(avaria => 
				avaria.placa.toLowerCase().includes(buscaLower) ||
				avaria.patrimonio.toLowerCase().includes(buscaLower) ||
				(avaria.assinatura && avaria.assinatura.toLowerCase().includes(buscaLower)) ||
				avaria.tipo_viatura.toLowerCase().includes(buscaLower) ||
				(avaria.problemas && avaria.problemas.toLowerCase().includes(buscaLower))
			);
		}

		return avariasFiltradas;
	}

	// FUNÇÃO: Exportar avarias para PDF
	async exportarAvariasParaPDF(avariasFiltradas, periodoTexto, statusTexto, buscaTexto, nomeArquivo) {
		// Ordenar por data mais recente
		const avariasOrdenadas = [...avariasFiltradas].sort((a, b) => 
			new Date(b.data_verificacao) - new Date(a.data_verificacao)
		);

		let tabelaHTML = '';

		if (avariasOrdenadas.length === 0) {
			tabelaHTML = `
				<div style="text-align: center; padding: 2rem; color: #666; font-style: italic;">
					Nenhuma avaria encontrada para os filtros selecionados
				</div>
			`;
		} else {
			tabelaHTML = `
				<table style="width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 9px;">
					<thead>
						<tr>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Data</th>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Viatura</th>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Placa</th>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Patrimônio</th>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Problemas</th>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Motorista</th>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Status</th>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Observações</th>
						</tr>
					</thead>
					<tbody>
			`;
			
			avariasOrdenadas.forEach(avaria => {
				// Converter problemas de JSON para array
				const problemasArray = typeof avaria.problemas === 'string' ? 
					JSON.parse(avaria.problemas) : avaria.problemas || [];
				
				const problemasText = problemasArray.length > 0 ? 
					problemasArray.map((p, i) => `${i + 1}. ${p}`).join('; ') : 
					'Nenhum problema informado';
				
				const problemasTruncado = problemasText.length > 100 ? 
					problemasText.substring(0, 97) + '...' : problemasText;
				
				const motorista = this.motoristas.find(m => m.id === avaria.motorista_id);
				const motoristaText = motorista ? 
					`${motorista.graduacao} ${motorista.nome_guerra || motorista.nomeGuerra}` : 
					avaria.assinatura || 'N/E';
				
				const observacoesTruncado = avaria.observacoes && avaria.observacoes.length > 50 ? 
					avaria.observacoes.substring(0, 47) + '...' : 
					(avaria.observacoes || '-');

				tabelaHTML += `
					<tr>
						<td style="border: 1px solid #ddd; padding: 6px;">${this.formatarDataDoBanco(avaria.data_verificacao)}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${avaria.tipo_viatura}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${avaria.placa}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${avaria.patrimonio}</td>
						<td style="border: 1px solid #ddd; padding: 6px;" title="${problemasText}">${problemasTruncado}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${motoristaText}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">
							<span style="background: ${this.getStatusColorAvaria(avaria.status)}; color: white; padding: 3px 6px; border-radius: 3px; font-size: 8px; display: inline-block;">
								${this.formatarStatusAvaria(avaria.status)}
							</span>
						</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${observacoesTruncado}</td>
					</tr>
				`;
			});
			
			tabelaHTML += `</tbody></table>`;
		}

		const htmlContent = `
			<div style="font-family: Arial, sans-serif; margin: 15px;">
				<div style="text-align: center; margin-bottom: 20px; border-bottom: 2px solid #1e3c72; padding-bottom: 10px;">
					<h1 style="color: #1e3c72; margin: 0; font-size: 24px;">RELATÓRIO DE AVARIAS REPORTADAS</h1>
					<h2 style="color: #2a5298; margin: 5px 0; font-size: 18px;">Polícia Militar de Pernambuco</h2>
					<h3 style="color: #666; margin: 5px 0; font-size: 14px;">4° BPM - Batalhão Barreto de Menezes</h3>
				</div>
				
				<div style="margin-bottom: 20px; background: #f8f9fa; padding: 15px; border-radius: 8px; border-left: 4px solid #1e3c72;">
					<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; font-size: 12px;">
						<div>
							<strong>Data do Relatório:</strong> ${new Date().toLocaleDateString('pt-BR')}
						</div>
						<div>
							<strong>Período:</strong> ${periodoTexto}
						</div>
						<div>
							<strong>Status:</strong> ${statusTexto}
						</div>
						<div>
							<strong>Busca:</strong> ${buscaTexto || 'Nenhuma'}
						</div>
						<div>
							<strong>Total de Avarias:</strong> ${avariasOrdenadas.length}
						</div>
					</div>
				</div>
				
				<div style="margin-bottom: 15px;">
					<h3 style="color: #1e3c72; margin-bottom: 10px; font-size: 16px;">RESUMO ESTATÍSTICO</h3>
					<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin-bottom: 15px;">
						<div style="background: #e0e7ff; padding: 10px; border-radius: 6px; text-align: center;">
							<div style="font-size: 12px; color: #666;">Pendentes</div>
							<div style="font-size: 24px; font-weight: bold; color: #3730a3;">${avariasOrdenadas.filter(a => a.status === 'PENDENTE').length}</div>
						</div>
						<div style="background: #fef3c7; padding: 10px; border-radius: 6px; text-align: center;">
							<div style="font-size: 12px; color: #666;">Em Análise</div>
							<div style="font-size: 24px; font-weight: bold; color: #d97706;">${avariasOrdenadas.filter(a => a.status === 'EM_ANALISE').length}</div>
						</div>
						<div style="background: #fef3c7; padding: 10px; border-radius: 6px; text-align: center;">
							<div style="font-size: 12px; color: #666;">Em Manutenção</div>
							<div style="font-size: 24px; font-weight: bold; color: #d97706;">${avariasOrdenadas.filter(a => a.status === 'EM_MANUTENCAO').length}</div>
						</div>
						<div style="background: #d1fae5; padding: 10px; border-radius: 6px; text-align: center;">
							<div style="font-size: 12px; color: #666;">Resolvidas</div>
							<div style="font-size: 24px; font-weight: bold; color: #065f46;">${avariasOrdenadas.filter(a => a.status === 'RESOLVIDA').length}</div>
						</div>
					</div>
				</div>
				
				<h3 style="color: #1e3c72; margin-bottom: 10px; font-size: 16px;">DETALHES DAS AVARIAS</h3>
				${tabelaHTML}
				
				<div style="margin-top: 30px; padding-top: 15px; border-top: 1px solid #ddd; font-size: 10px; color: #666;">
					<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 10px;">
						<div>
							<strong>Emitido por:</strong> Sistema de Gerenciamento de Frota - PMPE<br>
							<strong>Versão:</strong> 1.1<br>
							<strong>Data/Hora:</strong> ${new Date().toLocaleString('pt-BR')}
						</div>
						<div>
							<strong>Unidade:</strong> Dinter-I/4° BPM<br>
							<strong>Local:</strong> Caruaru - PE<br>
							<strong>Contato:</strong> viaturas4bpm@hotmail.com
						</div>
					</div>
				</div>
			</div>
		`;
		
		const printWindow = window.open('', '_blank');
		printWindow.document.write(`
			<!DOCTYPE html>
			<html>
				<head>
					<title>${nomeArquivo}</title>
					<style>
						body { 
							margin: 0; 
							padding: 0;
							font-family: Arial, sans-serif;
							background: white;
						}
						@media print {
							body { margin: 10px; }
							table { font-size: 8px !important; }
							th, td { padding: 4px 5px !important; }
							@page {
								size: landscape;
								margin: 10mm;
							}
						}
					</style>
				</head>
				<body>
					${htmlContent}
					<script>
						setTimeout(() => {
							window.print();
						}, 500);
					</script>
				</body>
			</html>
		`);
		printWindow.document.close();
	}

	// FUNÇÃO AUXILIAR: Obter cor do status para PDF
	getStatusColorAvaria(status) {
		switch(status) {
			case 'PENDENTE':
				return '#dc2626'; // Vermelho
			case 'EM_ANALISE':
				return '#d97706'; // Laranja
			case 'EM_MANUTENCAO':
				return '#d97706'; // Laranja
			case 'RESOLVIDA':
				return '#059669'; // Verde
			default:
				return '#6b7280'; // Cinza
		}
	}

	// FUNÇÃO MODIFICADA: Exportar para PDF - VERSÃO CORRIGIDA (SEM CONVERSÕES)
	async exportarParaPDF(tabela, nomeArquivo) {
		const periodo = document.getElementById('filtroPeriodo').value;
		const status = document.getElementById('filtroStatus').value;
		const periodoTexto = document.getElementById('filtroPeriodo').options[document.getElementById('filtroPeriodo').selectedIndex].text;
		const statusTexto = document.getElementById('filtroStatus').options[document.getElementById('filtroStatus').selectedIndex].text;
		
		// Obter dados filtrados
		let registrosFiltrados = [];
		const hoje = new Date();
		
		switch (periodo) {
			case 'hoje':
				const hojeStr = this.obterDataAtualFormatada();
				registrosFiltrados = this.registrosUso.filter(registro => 
					registro.data_inicial === hojeStr
				);
				break;
			case 'ontem':
				const ontem = new Date(hoje);
				ontem.setDate(hoje.getDate() - 1);
				const ontemStr = this.formatarDataParaYYYYMMDD(ontem);
				registrosFiltrados = this.registrosUso.filter(registro => 
					registro.data_inicial === ontemStr
				);
				break;
			case 'semana':
				const inicioSemana = new Date(hoje);
				inicioSemana.setDate(hoje.getDate() - hoje.getDay());
				registrosFiltrados = this.registrosUso.filter(registro => 
					new Date(registro.data_inicial) >= inicioSemana
				);
				break;
			case 'mes':
				const inicioMes = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
				registrosFiltrados = this.registrosUso.filter(registro => 
					new Date(registro.data_inicial) >= inicioMes
				);
				break;
			case 'ano':
				const inicioAno = new Date(hoje.getFullYear(), 0, 1);
				registrosFiltrados = this.registrosUso.filter(registro => 
					new Date(registro.data_inicial) >= inicioAno
				);
				break;
			case 'especifico':
				const dataEspecifica = document.getElementById('filtroDataEspecifica').value;
				registrosFiltrados = this.registrosUso.filter(registro => 
					registro.data_inicial === dataEspecifica
				);
				break;
			case 'todos':
				registrosFiltrados = [...this.registrosUso];
				break;
			default:
				registrosFiltrados = this.registrosUso.filter(registro => 
					registro.data_inicial === periodo
				);
		}
		
		// Ordenar por data mais recente
		registrosFiltrados.sort((a, b) => new Date(b.data_inicial) - new Date(a.data_inicial));
		
		// NOVA FUNÇÃO: Formatador SIMPLES - sem conversões
		const formatarDataSimples = (dataString) => {
			if (!dataString) return '-';
			
			// Se já está no formato YYYY-MM-DD, converter para DD/MM/YYYY
			if (typeof dataString === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dataString)) {
				const [ano, mes, dia] = dataString.split('-');
				return `${dia}/${mes}/${ano}`;
			}
			
			// Se já está no formato DD/MM/YYYY, retornar como está
			if (typeof dataString === 'string' && /^\d{2}\/\d{2}\/\d{4}$/.test(dataString)) {
				return dataString;
			}
			
			// Se for um objeto Date, formatar
			if (dataString instanceof Date) {
				const dia = String(dataString.getDate()).padStart(2, '0');
				const mes = String(dataString.getMonth() + 1).padStart(2, '0');
				const ano = dataString.getFullYear();
				return `${dia}/${mes}/${ano}`;
			}
			
			// Para qualquer outro caso, retornar como string
			return String(dataString);
		};
		
		let tabelaHTML = '';
		
		if (status === 'inativas') {
			// Mostrar viaturas não ativadas
			const viaturasAtivas = registrosFiltrados.map(v => v.viatura_id);
			const viaturasNaoAtivadas = this.viaturas.filter(viatura => 
				viatura.status === 'ATIVA' && !viaturasAtivas.includes(viatura.id)
			);
			
			tabelaHTML = `
				<table style="width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 10px;">
					<thead>
						<tr>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Data</th>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Viatura</th>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Placa</th>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Modelo</th>
							<th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;">Status</th>
						</tr>
					</thead>
					<tbody>
			`;
			
			viaturasNaoAtivadas.forEach(viatura => {
				tabelaHTML += `
					<tr>
						<td style="border: 1px solid #ddd; padding: 8px;">${new Date().toLocaleDateString('pt-BR')}</td>
						<td style="border: 1px solid #ddd; padding: 8px;">${viatura.patrimonio}</td>
						<td style="border: 1px solid #ddd; padding: 8px;">${viatura.placa}</td>
						<td style="border: 1px solid #ddd; padding: 8px;">${viatura.modelo}</td>
						<td style="border: 1px solid #ddd; padding: 8px;">
							<span style="background: #fee2e2; color: #991b1b; padding: 3px 6px; border-radius: 3px; font-size: 9px; display: inline-block;">Não Ativada</span>
						</td>
					</tr>
				`;
			});
			
			tabelaHTML += `</tbody></table>`;
		} else {
			// Tabela completa para registros ativos
			tabelaHTML = `
				<table style="width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 8px;">
					<thead>
						<tr>
							<th style="border: 1px solid #ddd; padding: 6px; background: #f5f5f5; text-align: left;">Data</th>
							<th style="border: 1px solid #ddd; padding: 6px; background: #f5f5f5; text-align: left;">Hora Saída</th>
							<th style="border: 1px solid #ddd; padding: 6px; background: #f5f5f5; text-align: left;">Viatura</th>
							<th style="border: 1px solid #ddd; padding: 6px; background: #f5f5f5; text-align: left;">Graduação</th>
							<th style="border: 1px solid #ddd; padding: 6px; background: #f5f5f5; text-align: left;">Motorista</th>
							<th style="border: 1px solid #ddd; padding: 6px; background: #f5f5f5; text-align: left;">Matrícula</th>
							<th style="border: 1px solid #ddd; padding: 6px; background: #f5f5f5; text-align: left;">CPF</th>
							<th style="border: 1px solid #ddd; padding: 6px; background: #f5f5f5; text-align: left;">Emprego/Missão</th>
							<th style="border: 1px solid #ddd; padding: 6px; background: #f5f5f5; text-align: left;">KM Inicial</th>
							<th style="border: 1px solid #ddd; padding: 6px; background: #f5f5f5; text-align: left;">KM Final</th>
							<th style="border: 1px solid #ddd; padding: 6px; background: #f5f5f5; text-align: left;">Data Retorno</th>
							<th style="border: 1px solid #ddd; padding: 6px; background: #f5f5f5; text-align: left;">Hora Retorno</th>
							<th style="border: 1px solid #ddd; padding: 6px; background: #f5f5f5; text-align: left;">Observações</th>
							<th style="border: 1px solid #ddd; padding: 6px; background: #f5f5f5; text-align: left;">Status</th>
						</tr>
					</thead>
					<tbody>
			`;
			
			registrosFiltrados.forEach(registro => {
				const viatura = this.viaturas.find(v => v.id === registro.viatura_id);
				const motorista = this.motoristas.find(m => m.id === registro.motorista_id);
				const placa = viatura ? viatura.placa : 'N/E';
				const modelo = viatura ? viatura.modelo : 'N/E';
				
				// AQUI ESTÁ O CORAÇÃO DA CORREÇÃO - SEM new Date()!
				tabelaHTML += `
					<tr>
						<td style="border: 1px solid #ddd; padding: 6px;">${formatarDataSimples(registro.data_inicial)}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${registro.hora_inicial || '-'}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">
							<strong>${viatura?.patrimonio || 'N/E'}</strong><br>
							<small>${placa}<br>${modelo}</small>
						</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${motorista?.graduacao || 'N/E'}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${motorista?.nome_guerra || 'N/E'}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${motorista?.matricula || 'N/E'}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${motorista?.cpf || 'N/E'}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${registro.emprego_missao || 'N/E'}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${registro.km_inicial || '-'}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${registro.km_final || '-'}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${formatarDataSimples(registro.data_final)}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${registro.hora_final || '-'}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">${registro.observacoes || '-'}</td>
						<td style="border: 1px solid #ddd; padding: 6px;">
							<span style="background: ${registro.km_final ? '#e8f5e8' : '#d1fae5'}; color: ${registro.km_final ? '#2e7d32' : '#065f46'}; padding: 3px 6px; border-radius: 3px; font-size: 7px; display: inline-block;">
								${registro.km_final ? 'Finalizada' : 'Em Andamento'}
							</span>
						</td>
					</tr>
				`;
			});
			
			tabelaHTML += `</tbody></table>`;
		}
		
		const htmlContent = `
			<div style="font-family: Arial, sans-serif; margin: 15px;">
				<div style="text-align: center; margin-bottom: 20px; border-bottom: 2px solid #1e3c72; padding-bottom: 10px;">
					<h1 style="color: #1e3c72; margin: 0; font-size: 24px;">RELATÓRIO DE VIATURAS ATIVAS</h1>
					<h2 style="color: #2a5298; margin: 5px 0; font-size: 18px;">Polícia Militar de Pernambuco</h2>
					<h3 style="color: #666; margin: 5px 0; font-size: 14px;">4° BPM - Batalhão Barreto de Menezes</h3>
				</div>
				
				<div style="margin-bottom: 20px; background: #f8f9fa; padding: 15px; border-radius: 8px; border-left: 4px solid #1e3c72;">
					<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; font-size: 12px;">
						<div>
							<strong>Data do Relatório:</strong> ${new Date().toLocaleDateString('pt-BR')}
						</div>
						<div>
							<strong>Período:</strong> ${periodoTexto}
						</div>
						<div>
							<strong>Status:</strong> ${statusTexto}
						</div>
						<div>
							<strong>Total de Registros:</strong> ${registrosFiltrados.length}
						</div>
					</div>
				</div>
				
				<div style="margin-bottom: 15px;">
					<h3 style="color: #1e3c72; margin-bottom: 10px; font-size: 16px;">RESUMO ESTATÍSTICO</h3>
					<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin-bottom: 15px;">
						<div style="background: #e8f5e8; padding: 10px; border-radius: 6px; text-align: center;">
							<div style="font-size: 12px; color: #666;">Viaturas Ativas</div>
							<div style="font-size: 24px; font-weight: bold; color: #2e7d32;">${(await this.obterViaturasAtivasHoje()).length}</div>
						</div>
						<div style="background: #fee2e2; padding: 10px; border-radius: 6px; text-align: center;">
							<div style="font-size: 12px; color: #666;">Não Ativadas</div>
							<div style="font-size: 24px; font-weight: bold; color: #991b1b;">${(await this.obterViaturasNaoAtivadasHoje()).length}</div>
						</div>
						<div style="background: #e0e7ff; padding: 10px; border-radius: 6px; text-align: center;">
							<div style="font-size: 12px; color: #666;">Em Andamento</div>
							<div style="font-size: 24px; font-weight: bold; color: #3730a3;">${registrosFiltrados.filter(r => !r.km_final).length}</div>
						</div>
						<div style="background: #d1fae5; padding: 10px; border-radius: 6px; text-align: center;">
							<div style="font-size: 12px; color: #666;">Finalizadas</div>
							<div style="font-size: 24px; font-weight: bold; color: #065f46;">${registrosFiltrados.filter(r => r.km_final).length}</div>
						</div>
					</div>
				</div>
				
				<h3 style="color: #1e3c72; margin-bottom: 10px; font-size: 16px;">DETALHES DOS REGISTROS</h3>
				${tabelaHTML}
				
				<div style="margin-top: 30px; padding-top: 15px; border-top: 1px solid #ddd; font-size: 10px; color: #666;">
					<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 10px;">
						<div>
							<strong>Emitido por:</strong> Sistema de Gerenciamento de Frota - PMPE<br>
							<strong>Versão:</strong> 1.1<br>
							<strong>Data/Hora:</strong> ${new Date().toLocaleString('pt-BR')}
						</div>
						<div>
							<strong>Unidade:</strong> Dinter-I/4° BPM<br>
							<strong>Local:</strong> Caruaru - PE<br>
							<strong>Contato:</strong> viaturas4bpm@hotmail.com
						</div>
					</div>
				</div>
			</div>
		`;
		
		const printWindow = window.open('', '_blank');
		printWindow.document.write(`
			<!DOCTYPE html>
			<html>
				<head>
					<title>${nomeArquivo}</title>
					<style>
						body { 
							margin: 0; 
							padding: 0;
							font-family: Arial, sans-serif;
							background: white;
						}
						@media print {
							body { margin: 10px; }
							table { font-size: 7px !important; }
							th, td { padding: 3px 4px !important; }
							@page {
								size: landscape;
								margin: 10mm;
							}
						}
					</style>
				</head>
				<body>
					${htmlContent}
					<script>
						setTimeout(() => {
							window.print();
						}, 500);
					</script>
				</body>
			</html>
		`);
		printWindow.document.close();
	}
    // FUNÇÃO: Exportar para Excel (simulação)
    exportarParaExcel(tabela, nomeArquivo) {
        let csv = [];
        const linhas = tabela.querySelectorAll('tr');
        
        for (let i = 0; i < linhas.length; i++) {
            let linha = [], colunas = linhas[i].querySelectorAll('td, th');
            
            for (let j = 0; j < colunas.length; j++) {
                // Remover HTML dos badges de status
                let texto = colunas[j].innerText.replace(/[\n\r]+|[\s]{2,}/g, ' ').trim();
                linha.push(`"${texto}"`);
            }
            
            csv.push(linha.join(';'));
        }

        const csvContent = "data:text/csv;charset=utf-8," + csv.join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `${nomeArquivo}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        alert('Relatório exportado para Excel!');
    }

    // FUNÇÃO MODIFICADA: Obter viaturas não ativadas hoje
    async obterViaturasNaoAtivadasHoje() {
        const hoje = this.obterDataAtualFormatada();
        const viaturasAtivas = (await this.obterViaturasAtivasHoje()).map(v => v.viatura_id);
        return this.viaturas.filter(viatura => 
            viatura.status === 'ATIVA' && !viaturasAtivas.includes(viatura.id)
        );
    }

    // FUNÇÃO MODIFICADA: Obter nome de guerra pela matrícula
    obterNomeGuerra(matricula) {
        if (!matricula) return 'N/E';
        
        // Buscar na lista de motoristas do sistema de frota
        const motorista = this.motoristas.find(m => m.matricula === matricula);
        if (motorista && motorista.nome_guerra) {
            return motorista.nome_guerra;
        }
        
        // Buscar no sistema de autenticação
        const user = auth.users.find(u => u.matricula === matricula);
        if (user && user.nomeGuerra) {
            return user.nomeGuerra;
        }
        
        // Fallback: buscar nome completo no registro de uso
        const registroUso = this.registrosUso.find(r => r.motorista?.matricula === matricula);
        if (registroUso && registroUso.motorista?.nome) {
            return registroUso.motorista.nome.split(' ')[0];
        }
        
        // Fallback final
        if (user && user.nome) {
            return user.nome.split(' ')[0];
        }
        
        return 'N/E';
    }

	// FUNÇÃO: Exportar relatório de avarias (ATUALIZADA - REMOVA O ALERTA)
	async exportarRelatorioAvarias(tipo) {
		const periodo = document.getElementById('filtroPeriodoAvarias').value;
		const status = document.getElementById('filtroStatusAvaria').value;
		const busca = document.getElementById('filtroBuscaAvarias').value;
		
		const periodoTexto = document.getElementById('filtroPeriodoAvarias').options[document.getElementById('filtroPeriodoAvarias').selectedIndex].text;
		const statusTexto = document.getElementById('filtroStatusAvaria').options[document.getElementById('filtroStatusAvaria').selectedIndex].text;
		
		// Obter avarias filtradas
		let avariasFiltradas = this.filtrarAvariasParaExport(periodo, status, busca);
		
		const nomeArquivo = `Relatorio_Avarias_${this.obterDataAtualFormatada()}`;
		
		if (tipo === 'pdf') {
			await this.exportarAvariasParaPDF(avariasFiltradas, periodoTexto, statusTexto, busca, nomeArquivo);
		}
	}
	
	
//#############################################################################
//## FUNÇÃO PARA GERAR O MAPA DA VIATURA	
	
async gerarMapaViatura() {
    try {
        // Mostrar modal para selecionar placa e mês
        const modalHTML = `
            <div class="modal-overlay" id="modalMapaViatura" style="
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0,0,0,0.5);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 1000;
            ">
                <div class="modal-content" style="
                    background: white;
                    padding: 2rem;
                    border-radius: 12px;
                    width: 90%;
                    max-width: 500px;
                    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
                ">
                    <h3 style="margin-top: 0; color: #1e3c72;">🗺️ Gerar Mapa de Viaturas</h3>
                    
                    <div class="form-group" style="margin-bottom: 1rem;">
                        <label for="placaViaturaMapa">Selecionar Viatura</label>
                        <select id="placaViaturaMapa" class="filter-select" style="width: 100%; padding: 8px;">
                            <option value="">Selecione uma opção...</option>
                            <option value="TODAS">🏢 Todas as Viaturas</option>
                            ${this.viaturas.map(viatura => `
                                <option value="${viatura.placa}">${viatura.placa} - ${viatura.patrimonio}</option>
                            `).join('')}
                        </select>
                    </div>
                    
                    <div class="form-group" style="margin-bottom: 1.5rem;">
                        <label for="mesMapaViatura">Mês de Referência</label>
                        <input type="month" id="mesMapaViatura" class="filter-select" style="width: 100%; padding: 8px;"
                               value="${new Date().toISOString().slice(0,7)}">
                    </div>
                    
                    <div style="display: flex; gap: 0.5rem; justify-content: flex-end; margin-top: 1.5rem;">
                        <button type="button" class="btn-secondary" onclick="frotaSystem.fecharModalMapa()" style="padding: 8px 16px;">
                            Cancelar
                        </button>
                        <button type="button" class="btn-primary" onclick="frotaSystem.confirmarGerarMapa()" style="padding: 8px 16px;">
                            Gerar Mapa
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Adicionar modal ao DOM
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
    } catch (error) {
        console.error('Erro ao abrir modal do mapa:', error);
        alert('Erro ao abrir ferramenta de geração de mapa.');
    }
}

// FUNÇÃO: Fechar modal do mapa
fecharModalMapa() {
    const modal = document.getElementById('modalMapaViatura');
    if (modal) {
        modal.remove();
    }
}

// FUNÇÃO: Confirmar geração do mapa
async confirmarGerarMapa() {
    try {
        const placa = document.getElementById('placaViaturaMapa').value;
        const mes = document.getElementById('mesMapaViatura').value;
        
        if (!placa) {
            alert('Por favor, selecione uma opção.');
            return;
        }
        
        if (!mes) {
            alert('Por favor, selecione um mês de referência.');
            return;
        }
        
        // Fechar modal
        this.fecharModalMapa();
        
        // Verificar se é para gerar todas as viaturas
        if (placa === 'TODAS') {
            await this.gerarMapaTodasViaturas(mes);
        } else {
            // Gerar o mapa individual
            await this.processarMapaViatura(placa, mes);
        }
        
    } catch (error) {
        console.error('Erro ao confirmar geração do mapa:', error);
        alert('Erro ao processar solicitação.');
    }
}

// NOVA FUNÇÃO: Gerar mapa para todas as viaturas
async gerarMapaTodasViaturas(mes) {
    try {
        // Mostrar indicador de carregamento
        const loadingHTML = `
            <div class="modal-overlay" id="modalLoadingMapa" style="
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0,0,0,0.7);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 1001;
                color: white;
                font-size: 1.2rem;
            ">
                <div style="text-align: center;">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">⏳</div>
                    <div>Gerando mapa completo...</div>
                    <div style="font-size: 0.9rem; opacity: 0.8; margin-top: 0.5rem;">Todas as viaturas - ${mes}</div>
                    <div style="font-size: 0.8rem; opacity: 0.6; margin-top: 0.5rem;">Processando ${this.viaturas.length} viaturas...</div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', loadingHTML);
        
        // Parse do mês selecionado
        const [ano, mesNum] = mes.split('-');
        
        // Formatar mês
        const meses = [
            'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
            'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
        ];
        const mesFormatado = `${meses[parseInt(mesNum) - 1]} de ${ano}`;
        
        // Criar nova janela com todos os mapas
        const novaJanela = window.open('', '_blank');
        
        let htmlConteudo = '';
        let mapaIndex = 1;
        
        // Processar cada viatura
        for (const viatura of this.viaturas) {
            // Filtrar registros da viatura no mês selecionado
            const registrosFiltrados = this.registrosUso.filter(registro => {
                const registroViatura = this.viaturas.find(v => v.id === registro.viatura_id);
                if (!registroViatura || registroViatura.placa !== viatura.placa) {
                    return false;
                }
                
                // Verificar se a data está dentro do mês selecionado
                const dataRegistro = new Date(registro.data_inicial);
                const dataInicio = new Date(ano, mesNum - 1, 1);
                const dataFim = new Date(ano, mesNum, 0);
                return dataRegistro >= dataInicio && dataRegistro <= dataFim;
            });
            
            // Ordenar por data
            registrosFiltrados.sort((a, b) => new Date(a.data_inicial) - new Date(b.data_inicial));
            
            // Calcular dados de combustível
            const dadosCombustivel = this.calcularConsumoCombustivelViatura(viatura.placa, mes);
            
            // Adicionar o mapa completo desta viatura
            htmlConteudo += this.gerarHTMLMapaIndividualCompleto(viatura, registrosFiltrados, mes, dadosCombustivel, mesFormatado, mapaIndex);
            
            mapaIndex++;
        }
        
        // HTML completo
        const html = `
            <!DOCTYPE html>
            <html lang="pt-BR">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Mapa Completo - Todas as Viaturas - ${mesFormatado}</title>
                <style>
                    * {
                        margin: 0;
                        padding: 0;
                        box-sizing: border-box;
                    }
                    
                    body {
                        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                        line-height: 1.6;
                        color: #333;
                        background: #f8f9fa;
                        padding: 20px;
                    }
                    
                    .container-completo {
                        max-width: 1400px;
                        margin: 0 auto;
                        background: white;
                        padding: 30px;
                        border-radius: 15px;
                        box-shadow: 0 5px 20px rgba(0,0,0,0.1);
                    }
                    
                    .header-completo {
                        text-align: center;
                        margin-bottom: 40px;
                        padding-bottom: 20px;
                        border-bottom: 4px solid #1e3c72;
                        background: linear-gradient(135deg, #f5f7ff, #e8eeff);
                        border-radius: 10px;
                        padding: 30px;
                    }
                    
                    .header-completo h1 {
                        color: #1e3c72;
                        font-size: 2.5rem;
                        margin-bottom: 10px;
                    }
                    
                    .header-completo h2 {
                        color: #2a5298;
                        font-size: 1.8rem;
                        font-weight: normal;
                        margin-bottom: 10px;
                    }
                    
                    .header-completo .info-total {
                        display: inline-block;
                        background: #1e3c72;
                        color: white;
                        padding: 10px 20px;
                        border-radius: 25px;
                        font-size: 1.2rem;
                        margin-top: 15px;
                    }
                    
                    .indice {
                        background: #f8f9fa;
                        padding: 20px;
                        border-radius: 10px;
                        margin-bottom: 30px;
                        border-left: 5px solid #1e3c72;
                    }
                    
                    .indice h3 {
                        color: #1e3c72;
                        margin-bottom: 15px;
                    }
                    
                    .indice-lista {
                        display: grid;
                        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                        gap: 10px;
                    }
                    
                    .item-indice {
                        padding: 10px;
                        border-bottom: 1px solid #eee;
                        display: flex;
                        align-items: center;
                        cursor: pointer;
                        transition: background 0.2s;
                    }
                    
                    .item-indice:hover {
                        background: #e8eeff;
                    }
                    
                    .item-indice .numero {
                        background: #1e3c72;
                        color: white;
                        width: 30px;
                        height: 30px;
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        margin-right: 10px;
                        font-weight: bold;
                    }
                    
                    .print-actions {
                        text-align: center;
                        margin-bottom: 20px;
                    }
                    
                    .btn-print {
                        background: linear-gradient(135deg, #1e3c72, #2a5298);
                        color: white;
                        border: none;
                        padding: 12px 30px;
                        border-radius: 8px;
                        cursor: pointer;
                        font-size: 1rem;
                        font-weight: 600;
                        display: inline-flex;
                        align-items: center;
                        gap: 8px;
                        transition: transform 0.2s, box-shadow 0.2s;
                    }
                    
                    .btn-print:hover {
                        transform: translateY(-2px);
                        box-shadow: 0 5px 15px rgba(30, 60, 114, 0.3);
                    }
                    
                    /* Estilos do mapa individual (mesmo do mapa único) */
                    .container-viatura {
                        margin-bottom: 50px;
                        padding: 30px;
                        background: white;
                        border-radius: 15px;
                        box-shadow: 0 3px 15px rgba(0,0,0,0.08);
                        page-break-inside: avoid;
                    }
                    
                    .header-viatura {
                        text-align: center;
                        margin-bottom: 30px;
                        padding-bottom: 20px;
                        border-bottom: 3px solid #1e3c72;
                    }
                    
                    .header-viatura h2 {
                        color: #1e3c72;
                        font-size: 2.2rem;
                        margin-bottom: 10px;
                    }
                    
                    .header-viatura h3 {
                        color: #2a5298;
                        font-size: 1.5rem;
                        font-weight: normal;
                    }
                    
                    .stats-grid {
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                        gap: 15px;
                        margin-bottom: 30px;
                    }
                    
                    .stats-grid-full {
                        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    }
                    
                    .stat-card {
                        background: linear-gradient(135deg, #f5f7ff, #e8eeff);
                        padding: 20px;
                        border-radius: 10px;
                        border-left: 5px solid #1e3c72;
                    }
                    
                    .stat-card.combustivel {
                        border-left-color: #e67e22;
                        background: linear-gradient(135deg, #fff8f0, #ffe8d1);
                    }
                    
                    .stat-card h3 {
                        color: #1e3c72;
                        font-size: 0.9rem;
                        margin-bottom: 10px;
                        text-transform: uppercase;
                        letter-spacing: 1px;
                    }
                    
                    .stat-card.combustivel h3 {
                        color: #e67e22;
                    }
                    
                    .stat-card .value {
                        font-size: 1.8rem;
                        font-weight: bold;
                        color: #2a5298;
                        display: flex;
                        align-items: baseline;
                    }
                    
                    .stat-card.combustivel .value {
                        color: #e67e22;
                    }
                    
                    .stat-card .unit {
                        font-size: 1rem;
                        color: #666;
                        margin-left: 5px;
                        font-weight: normal;
                    }
                    
                    .stat-card .sub-value {
                        font-size: 0.9rem;
                        color: #666;
                        margin-top: 5px;
                    }
                    
                    .section-title {
                        color: #1e3c72;
                        margin: 30px 0 15px 0;
                        padding-bottom: 10px;
                        border-bottom: 2px solid #e8eeff;
                        font-size: 1.3rem;
                    }
                    
                    .section-title.combustivel {
                        color: #e67e22;
                        border-bottom: 2px solid #ffe8d1;
                    }
                    
                    .table-container {
                        overflow-x: auto;
                        margin-bottom: 30px;
                    }
                    
                    table {
                        width: 100%;
                        border-collapse: collapse;
                        font-size: 0.9rem;
                    }
                    
                    th {
                        background: linear-gradient(135deg, #1e3c72, #2a5298);
                        color: white;
                        padding: 12px 8px;
                        text-align: left;
                        font-weight: 600;
                    }
                    
                    .table-combustivel th {
                        background: linear-gradient(135deg, #e67e22, #d35400);
                    }
                    
                    td {
                        padding: 10px 8px;
                        border-bottom: 1px solid #eee;
                    }
                    
                    tr:nth-child(even) {
                        background-color: #f8f9fa;
                    }
                    
                    tr:hover {
                        background-color: #e8eeff;
                    }
                    
                    .table-combustivel tr:hover {
                        background-color: #fff8f0;
                    }
                    
                    .status-badge {
                        padding: 4px 8px;
                        border-radius: 12px;
                        font-size: 0.8rem;
                        font-weight: 500;
                    }
                    
                    .status-ativo {
                        background: #d1fae5;
                        color: #065f46;
                    }
                    
                    .status-finalizada {
                        background: #e8f5e8;
                        color: #2e7d32;
                    }
                    
                    .combustivel-badge {
                        padding: 4px 8px;
                        border-radius: 12px;
                        font-size: 0.8rem;
                        font-weight: 500;
                    }
                    
                    .badge-etanol {
                        background: #27ae60;
                        color: white;
                    }
                    
                    .badge-gasolina {
                        background: #e67e22;
                        color: white;
                    }
                    
                    .badge-diesel {
                        background: #7f8c8d;
                        color: white;
                    }
                    
                    .no-data {
                        text-align: center;
                        padding: 2rem;
                        color: #666;
                        font-style: italic;
                    }
                    
                    @media print {
                        body {
                            background: white;
                            padding: 0;
                        }
                        
                        .container-completo {
                            box-shadow: none;
                            padding: 15px;
                        }
                        
                        .print-actions {
                            display: none;
                        }
                        
                        th {
                            background: #1e3c72 !important;
                            -webkit-print-color-adjust: exact;
                            color-adjust: exact;
                        }
                        
                        .table-combustivel th {
                            background: #e67e22 !important;
                        }
                        
                        .stat-card {
                            border: 1px solid #ddd;
                        }
                        
                        .indice {
                            page-break-after: always;
                        }
                    }
                </style>
            </head>
            <body>
                <div class="container-completo">
                    <div class="header-completo">
                        <h1>🗺️ MAPA COMPLETO DE UTILIZAÇÃO</h1>
                        <h2>TODAS AS VIATURAS</h2>
                        <h3>${mesFormatado}</h3>
                        <div class="info-total">
                            Total de ${this.viaturas.length} viaturas
                        </div>
                    </div>
                    
                    <div class="print-actions">
                        <button class="btn-print" onclick="window.print()">
                            🖨️ Imprimir Mapa Completo
                        </button>
                    </div>
                    
                    <!-- ÍNDICE -->
                    <div class="indice">
                        <h3>📑 ÍNDICE DE VIATURAS</h3>
                        <div class="indice-lista">
                            ${this.viaturas.map((viatura, index) => `
                                <div class="item-indice" onclick="scrollToViatura(${index + 1})">
                                    <div class="numero">${index + 1}</div>
                                    <div>
                                        <strong>${viatura.placa}</strong> - ${viatura.patrimonio}
                                        <div style="font-size: 0.9rem; color: #666;">
                                            ${this.registrosUso.filter(r => {
                                                const registroViatura = this.viaturas.find(v => v.id === r.viatura_id);
                                                return registroViatura?.placa === viatura.placa;
                                            }).length} missões registradas
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <!-- MAPAS INDIVIDUAIS COMPLETOS -->
                    ${htmlConteudo}
                    
                    <div style="text-align: center; margin-top: 50px; padding-top: 20px; border-top: 1px solid #eee; color: #666;">
                        <p>Gerado em: ${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString('pt-BR')}</p>
                        <p>Sistema de Controle de Frota - ${new Date().getFullYear()}</p>
                        <p style="font-size: 0.9rem; margin-top: 10px;">Total de ${this.viaturas.length} viaturas processadas</p>
                    </div>
                </div>
                
                <script>
                    // Função para rolar até uma viatura específica
                    function scrollToViatura(numero) {
                        const elemento = document.getElementById('viatura-' + numero);
                        if (elemento) {
                            elemento.scrollIntoView({ behavior: 'smooth' });
                        }
                    }
                </script>
            </body>
            </html>
        `;
        
        // Remover loading
        this.fecharLoadingMapa();
        
        // Escrever na nova janela
        novaJanela.document.write(html);
        novaJanela.document.close();
        
    } catch (error) {
        console.error('Erro ao gerar mapa completo:', error);
        this.fecharLoadingMapa();
        alert('Erro ao gerar mapa completo das viaturas.');
    }
}

// FUNÇÃO AUXILIAR: Gerar HTML do mapa individual completo (igual ao mapa único)
gerarHTMLMapaIndividualCompleto(viatura, registros, mesReferencia, dadosCombustivel, mesFormatado, indice) {
    // Calcular totais das missões
    let totalKmPercorrido = 0;
    let totalDiasTrabalhados = registros.length;
    let totalHorasTrabalhadas = 0;
    
    registros.forEach(registro => {
        if (registro.km_final && registro.km_inicial) {
            const kmInicial = parseFloat(registro.km_inicial) || 0;
            const kmFinal = parseFloat(registro.km_final) || 0;
            totalKmPercorrido += (kmFinal - kmInicial);
        }
        
        // Calcular horas trabalhadas se houver hora final
        if (registro.hora_final && registro.hora_inicial) {
            const horaIni = this.converterHoraParaMinutos(registro.hora_inicial);
            const horaFim = this.converterHoraParaMinutos(registro.hora_final);
            totalHorasTrabalhadas += Math.max(0, horaFim - horaIni) / 60;
        }
    });
    
    // Calcular médias de consumo
    const mediaConsumo = this.calcularMediaConsumo(totalKmPercorrido, dadosCombustivel.totalLitros);
    const custoPorKm = this.calcularCustoPorKm(dadosCombustivel.totalValor, totalKmPercorrido);
    
    return `
        <div id="viatura-${indice}" class="container-viatura">
            <!-- Cabeçalho da viatura -->
            <div class="header-viatura">
                <div style="display: flex; align-items: center; justify-content: center; gap: 15px; margin-bottom: 10px;">
                    <div style="background: #1e3c72; color: white; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.2rem;">
                        ${indice}
                    </div>
                    <div>
                        <h2>${viatura.placa} - ${viatura.patrimonio}</h2>
                        <h3>${mesFormatado}</h3>
                    </div>
                </div>
            </div>
            
            <!-- ESTATÍSTICAS GERAIS -->
            <h2 class="section-title">📊 ESTATÍSTICAS DO MÊS</h2>
            <div class="stats-grid stats-grid-full">
                <div class="stat-card">
                    <h3>Total de vezes Utilizada</h3>
                    <div class="value">${totalDiasTrabalhados}<span class="unit"> Vezes</span></div>
                </div>
                
                <div class="stat-card">
                    <h3>Quilometragem Total</h3>
                    <div class="value">${totalKmPercorrido.toFixed(1)}<span class="unit">km</span></div>
                    <div class="sub-value">Média diária: ${totalDiasTrabalhados > 0 ? (totalKmPercorrido / totalDiasTrabalhados).toFixed(1) : '0'} km/dia</div>
                </div>
                
                <div class="stat-card">
                    <h3>Horas em Serviço</h3>
                    <div class="value">${totalHorasTrabalhadas.toFixed(1)}<span class="unit">horas</span></div>
                </div>
                
                <div class="stat-card combustivel">
                    <h3>Litros Abastecidos</h3>
                    <div class="value">${dadosCombustivel.totalLitros.toFixed(1)}<span class="unit">L</span></div>
                    <div class="sub-value">
                        ${dadosCombustivel.etanol > 0 ? `Etanol: ${dadosCombustivel.etanol.toFixed(1)}L` : ''}
                        ${dadosCombustivel.etanol > 0 && dadosCombustivel.gasolina > 0 ? ' | ' : ''}
                        ${dadosCombustivel.gasolina > 0 ? `Gasolina: ${dadosCombustivel.gasolina.toFixed(1)}L` : ''}
                    </div>
                </div>
                
                <div class="stat-card combustivel">
                    <h3>Valor Gasto em Combustível</h3>
                    <div class="value">R$ ${dadosCombustivel.totalValor.toFixed(2)}</div>
                    <div class="sub-value">${dadosCombustivel.quantidadeAbastecimentos} abastecimento(s)</div>
                </div>
                
                <div class="stat-card combustivel">
                    <h3>Média de Consumo</h3>
                    <div class="value">${mediaConsumo}<span class="unit">km/L</span></div>
                    <div class="sub-value">Custo/km: R$ ${custoPorKm}</div>
                </div>
            </div>
            
            <!-- SEÇÃO: REGISTROS DE MISSÕES (TABELA COMPLETA) -->
            <h2 class="section-title">📋 REGISTROS DE MISSÕES - ${mesFormatado}</h2>
            <div class="table-container">
                ${registros.length > 0 ? `
                <table>
                    <thead>
                        <tr>
                            <th>Data</th>
                            <th>Hora Saída</th>
                            <th>Hora Retorno</th>
                            <th>Motorista</th>
                            <th>Matrícula</th>
                            <th>Emprego/Missão</th>
                            <th>KM Inicial</th>
                            <th>KM Final</th>
                            <th>KM Percorrido</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${registros.map(registro => {
                            const motorista = this.motoristas.find(m => m.id === registro.motorista_id);
                            const kmInicial = parseFloat(registro.km_inicial) || 0;
                            const kmFinal = parseFloat(registro.km_final) || 0;
                            const kmPercorrido = registro.km_final ? (kmFinal - kmInicial) : 0;
                            
                            return `
                                <tr>
                                    <td>${this.formatarDataDoBanco(registro.data_inicial)}</td>
                                    <td>${registro.hora_inicial}</td>
                                    <td>${registro.hora_final || '-'}</td>
                                    <td>${motorista ? `${motorista.graduacao || ''} ${motorista.nome_guerra || ''}`.trim() : 'N/E'}</td>
                                    <td>${motorista?.matricula || 'N/E'}</td>
                                    <td>${registro.emprego_missao || '-'}</td>
                                    <td>${registro.km_inicial}</td>
                                    <td>${registro.km_final || '-'}</td>
                                    <td>${registro.km_final ? kmPercorrido.toFixed(1) : '-'}</td>
                                    <td>
                                        <span class="status-badge ${registro.km_final ? 'status-finalizada' : 'status-ativo'}">
                                            ${registro.km_final ? 'Finalizada' : 'Em Andamento'}
                                        </span>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                        
                        <tr style="background: #e8eeff; font-weight: bold;">
                            <td colspan="7" style="text-align: right;">TOTAIS DO MÊS:</td>
                            <td>-</td>
                            <td>${totalKmPercorrido.toFixed(1)} km</td>
                            <td>-</td>
                        </tr>
                    </tbody>
                </table>
                ` : `
                <div class="no-data">
                    <p>Nenhuma missão registrada para este mês.</p>
                </div>
                `}
            </div>
            
            <!-- SEÇÃO: REGISTROS DE ABASTECIMENTO -->
            <h2 class="section-title combustivel">⛽ REGISTROS DE ABASTECIMENTO - ${mesFormatado}</h2>
            <div class="table-container">
                ${dadosCombustivel.detalhes.length > 0 ? `
                <table class="table-combustivel">
                    <thead>
                        <tr>
                            <th>Data</th>
                            <th>Hora</th>
                            <th>Combustível</th>
                            <th>Litros</th>
                            <th>Valor Unitário</th>
                            <th>Valor Total</th>
                            <th>Posto</th>
                            <th>KM</th>
                            <th>Motorista</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${dadosCombustivel.detalhes.map(detalhe => {
                            const badgeClass = detalhe.combustivel.includes('ETANOL') ? 'badge-etanol' : 
                                              detalhe.combustivel.includes('GASOLINA') ? 'badge-gasolina' : 
                                              detalhe.combustivel.includes('DIESEL') ? 'badge-diesel' : '';
                            
                            return `
                                <tr>
                                    <td>${detalhe.data}</td>
                                    <td>${detalhe.hora}</td>
                                    <td>
                                        <span class="combustivel-badge ${badgeClass}">
                                            ${detalhe.combustivel}
                                        </span>
                                    </td>
                                    <td>${detalhe.litros.toFixed(1)}L</td>
                                    <td>R$ ${detalhe.valorPorLitro}</td>
                                    <td>R$ ${detalhe.valor.toFixed(2)}</td>
                                    <td>${detalhe.posto}</td>
                                    <td>${detalhe.km}</td>
                                    <td>${detalhe.motorista}</td>
                                </tr>
                            `;
                        }).join('')}
                        
                        <tr style="background: #fff8f0; font-weight: bold;">
                            <td colspan="3" style="text-align: right;">TOTAIS DO MÊS:</td>
                            <td>${dadosCombustivel.totalLitros.toFixed(1)}L</td>
                            <td>-</td>
                            <td>R$ ${dadosCombustivel.totalValor.toFixed(2)}</td>
                            <td colspan="3"></td>
                        </tr>
                    </tbody>
                </table>
                ` : `
                <div class="no-data">
                    <p>Nenhum abastecimento registrado para este mês.</p>
                </div>
                `}
            </div>
            
            <!-- SEÇÃO: RESUMO FINANCEIRO -->
            ${dadosCombustivel.totalLitros > 0 && totalKmPercorrido > 0 ? `
            <h2 class="section-title combustivel">💰 RESUMO FINANCEIRO</h2>
            <div class="stats-grid" style="grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));">
                <div class="stat-card combustivel">
                    <h3>Custo Operacional por KM</h3>
                    <div class="value">R$ ${custoPorKm}<span class="unit">/km</span></div>
                    <div class="sub-value">Baseado em R$ ${dadosCombustivel.totalValor.toFixed(2)} / ${totalKmPercorrido.toFixed(1)} km</div>
                </div>
                
                <div class="stat-card combustivel">
                    <h3>Eficiência do Combustível</h3>
                    <div class="value">${mediaConsumo}<span class="unit">km/L</span></div>
                    <div class="sub-value">${totalKmPercorrido.toFixed(1)} km / ${dadosCombustivel.totalLitros.toFixed(1)} L</div>
                </div>
                
                <div class="stat-card combustivel">
                    <h3>Custo Diário Médio</h3>
                    <div class="value">R$ ${totalDiasTrabalhados > 0 ? (dadosCombustivel.totalValor / totalDiasTrabalhados).toFixed(2) : '0.00'}</div>
                    <div class="sub-value">Por dia de utilização</div>
                </div>
            </div>
            ` : ''}
        </div>
    `;
}

// FUNÇÃO: Processar e gerar mapa da viatura
async processarMapaViatura(placa, mes) {
    try {
        // Mostrar indicador de carregamento
        const loadingHTML = `
            <div class="modal-overlay" id="modalLoadingMapa" style="
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0,0,0,0.7);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 1001;
                color: white;
                font-size: 1.2rem;
            ">
                <div style="text-align: center;">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">⏳</div>
                    <div>Gerando mapa da viatura...</div>
                    <div style="font-size: 0.9rem; opacity: 0.8; margin-top: 0.5rem;">${placa} - ${mes}</div>
                    <div style="font-size: 0.8rem; opacity: 0.6; margin-top: 0.5rem;">Calculando consumo de combustível...</div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', loadingHTML);
        
        // Parse do mês selecionado
        const [ano, mesNum] = mes.split('-');
        const dataInicio = new Date(ano, mesNum - 1, 1);
        const dataFim = new Date(ano, mesNum, 0); // Último dia do mês
        
        // Encontrar viatura pela placa
        const viatura = this.viaturas.find(v => v.placa === placa);
        if (!viatura) {
            this.fecharLoadingMapa();
            alert('Viatura não encontrada!');
            return;
        }
        
        // Filtrar registros da viatura no mês selecionado
        const registrosFiltrados = this.registrosUso.filter(registro => {
            const registroViatura = this.viaturas.find(v => v.id === registro.viatura_id);
            if (!registroViatura || registroViatura.placa !== placa) {
                return false;
            }
            
            // Verificar se a data está dentro do mês selecionado
            const dataRegistro = new Date(registro.data_inicial);
            return dataRegistro >= dataInicio && dataRegistro <= dataFim;
        });
        
        // Ordenar por data
        registrosFiltrados.sort((a, b) => new Date(a.data_inicial) - new Date(b.data_inicial));
        
        // Calcular dados de combustível
        const dadosCombustivel = this.calcularConsumoCombustivelViatura(placa, mes);
        
        // Remover loading
        this.fecharLoadingMapa();
        
        if (registrosFiltrados.length === 0 && dadosCombustivel.quantidadeAbastecimentos === 0) {
            alert(`Nenhum registro ou abastecimento encontrado para a viatura ${placa} no mês ${mes}`);
            return;
        }
        
        // Gerar HTML do mapa atualizado
        await this.gerarHTMLMapaViatura(viatura, registrosFiltrados, mes, dadosCombustivel);
        
    } catch (error) {
        console.error('Erro ao processar mapa da viatura:', error);
        this.fecharLoadingMapa();
        alert('Erro ao gerar mapa da viatura.');
    }
}

// FUNÇÃO: Fechar modal de loading
fecharLoadingMapa() {
    const modal = document.getElementById('modalLoadingMapa');
    if (modal) {
        modal.remove();
    }
}

// FUNÇÃO: Gerar HTML do mapa da viatura (mantida igual para mapa individual)
async gerarHTMLMapaViatura(viatura, registros, mesReferencia, dadosCombustivel) {
    // Calcular totais das missões
    let totalKmPercorrido = 0;
    let totalDiasTrabalhados = registros.length;
    let totalHorasTrabalhadas = 0;
    
    registros.forEach(registro => {
        if (registro.km_final && registro.km_inicial) {
            const kmInicial = parseFloat(registro.km_inicial) || 0;
            const kmFinal = parseFloat(registro.km_final) || 0;
            totalKmPercorrido += (kmFinal - kmInicial);
        }
        
        // Calcular horas trabalhadas se houver hora final
        if (registro.hora_final && registro.hora_inicial) {
            const horaIni = this.converterHoraParaMinutos(registro.hora_inicial);
            const horaFim = this.converterHoraParaMinutos(registro.hora_final);
            totalHorasTrabalhadas += Math.max(0, horaFim - horaIni) / 60;
        }
    });
    
    // Calcular médias de consumo
    const mediaConsumo = this.calcularMediaConsumo(totalKmPercorrido, dadosCombustivel.totalLitros);
    const custoPorKm = this.calcularCustoPorKm(dadosCombustivel.totalValor, totalKmPercorrido);
    
    // Formatar mês
    const meses = [
        'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
        'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    const [ano, mesNum] = mesReferencia.split('-');
    const mesFormatado = `${meses[parseInt(mesNum) - 1]} de ${ano}`;
    
    // Criar nova janela com o mapa
    const novaJanela = window.open('', '_blank');
    const html = `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Mapa da Viatura - ${viatura.placa} - ${mesFormatado}</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    line-height: 1.6;
                    color: #333;
                    background: #f8f9fa;
                    padding: 20px;
                }
                
                .container {
                    max-width: 1400px;
                    margin: 0 auto;
                    background: white;
                    padding: 30px;
                    border-radius: 15px;
                    box-shadow: 0 5px 20px rgba(0,0,0,0.1);
                }
                
                .header {
                    text-align: center;
                    margin-bottom: 30px;
                    padding-bottom: 20px;
                    border-bottom: 3px solid #1e3c72;
                }
                
                .header h1 {
                    color: #1e3c72;
                    font-size: 2.2rem;
                    margin-bottom: 10px;
                }
                
                .header h2 {
                    color: #2a5298;
                    font-size: 1.5rem;
                    font-weight: normal;
                }
                
                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 15px;
                    margin-bottom: 30px;
                }
                
                .stats-grid-full {
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                }
                
                .stat-card {
                    background: linear-gradient(135deg, #f5f7ff, #e8eeff);
                    padding: 20px;
                    border-radius: 10px;
                    border-left: 5px solid #1e3c72;
                }
                
                .stat-card.combustivel {
                    border-left-color: #e67e22;
                    background: linear-gradient(135deg, #fff8f0, #ffe8d1);
                }
                
                .stat-card h3 {
                    color: #1e3c72;
                    font-size: 0.9rem;
                    margin-bottom: 10px;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }
                
                .stat-card.combustivel h3 {
                    color: #e67e22;
                }
                
                .stat-card .value {
                    font-size: 1.8rem;
                    font-weight: bold;
                    color: #2a5298;
                    display: flex;
                    align-items: baseline;
                }
                
                .stat-card.combustivel .value {
                    color: #e67e22;
                }
                
                .stat-card .unit {
                    font-size: 1rem;
                    color: #666;
                    margin-left: 5px;
                    font-weight: normal;
                }
                
                .stat-card .sub-value {
                    font-size: 0.9rem;
                    color: #666;
                    margin-top: 5px;
                }
                
                .section-title {
                    color: #1e3c72;
                    margin: 30px 0 15px 0;
                    padding-bottom: 10px;
                    border-bottom: 2px solid #e8eeff;
                    font-size: 1.3rem;
                }
                
                .section-title.combustivel {
                    color: #e67e22;
                    border-bottom: 2px solid #ffe8d1;
                }
                
                .table-container {
                    overflow-x: auto;
                    margin-bottom: 30px;
                }
                
                table {
                    width: 100%;
                    border-collapse: collapse;
                    font-size: 0.9rem;
                }
                
                th {
                    background: linear-gradient(135deg, #1e3c72, #2a5298);
                    color: white;
                    padding: 12px 8px;
                    text-align: left;
                    font-weight: 600;
                }
                
                .table-combustivel th {
                    background: linear-gradient(135deg, #e67e22, #d35400);
                }
                
                td {
                    padding: 10px 8px;
                    border-bottom: 1px solid #eee;
                }
                
                tr:nth-child(even) {
                    background-color: #f8f9fa;
                }
                
                tr:hover {
                    background-color: #e8eeff;
                }
                
                .table-combustivel tr:hover {
                    background-color: #fff8f0;
                }
                
                .status-badge {
                    padding: 4px 8px;
                    border-radius: 12px;
                    font-size: 0.8rem;
                    font-weight: 500;
                }
                
                .status-ativo {
                    background: #d1fae5;
                    color: #065f46;
                }
                
                .status-finalizada {
                    background: #e8f5e8;
                    color: #2e7d32;
                }
                
                .combustivel-badge {
                    padding: 4px 8px;
                    border-radius: 12px;
                    font-size: 0.8rem;
                    font-weight: 500;
                }
                
                .badge-etanol {
                    background: #27ae60;
                    color: white;
                }
                
                .badge-gasolina {
                    background: #e67e22;
                    color: white;
                }
                
                .badge-diesel {
                    background: #7f8c8d;
                    color: white;
                }
                
                .footer {
                    text-align: center;
                    margin-top: 40px;
                    padding-top: 20px;
                    border-top: 1px solid #eee;
                    color: #666;
                    font-size: 0.9rem;
                }
                
                .print-actions {
                    text-align: center;
                    margin-bottom: 20px;
                }
                
                .btn-print {
                    background: linear-gradient(135deg, #1e3c72, #2a5298);
                    color: white;
                    border: none;
                    padding: 12px 30px;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 1rem;
                    font-weight: 600;
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    transition: transform 0.2s, box-shadow 0.2s;
                }
                
                .btn-print:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(30, 60, 114, 0.3);
                }
                
                .no-data {
                    text-align: center;
                    padding: 2rem;
                    color: #666;
                    font-style: italic;
                }
                
                @media print {
                    body {
                        background: white;
                        padding: 0;
                    }
                    
                    .container {
                        box-shadow: none;
                        padding: 15px;
                    }
                    
                    .print-actions {
                        display: none;
                    }
                    
                    th {
                        background: #1e3c72 !important;
                        -webkit-print-color-adjust: exact;
                        color-adjust: exact;
                    }
                    
                    .table-combustivel th {
                        background: #e67e22 !important;
                    }
                    
                    .stat-card {
                        border: 1px solid #ddd;
                    }
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🗺️ MAPA DE UTILIZAÇÃO DE VIATURA</h1>
                    <h2>${viatura.placa} - ${viatura.patrimonio}</h2>
                    <h3>${mesFormatado}</h3>
                </div>
                
                <div class="print-actions">
                    <button class="btn-print" onclick="window.print()">
                        🖨️ Imprimir Mapa
                    </button>
                </div>
                
                <!-- SEÇÃO: ESTATÍSTICAS GERAIS -->
                <h2 class="section-title">📊 ESTATÍSTICAS DO MÊS</h2>
                <div class="stats-grid stats-grid-full">
                    <div class="stat-card">
                        <h3>Total de vezes Utilizada</h3>
                        <div class="value">${totalDiasTrabalhados}<span class="unit"> Vezes</span></div>
                    </div>
                    
                    <div class="stat-card">
                        <h3>Quilometragem Total</h3>
                        <div class="value">${totalKmPercorrido.toFixed(1)}<span class="unit">km</span></div>
                        <div class="sub-value">Média diária: ${totalDiasTrabalhados > 0 ? (totalKmPercorrido / totalDiasTrabalhados).toFixed(1) : '0'} km/dia</div>
                    </div>
                    
                    <div class="stat-card">
                        <h3>Horas em Serviço</h3>
                        <div class="value">${totalHorasTrabalhadas.toFixed(1)}<span class="unit">horas</span></div>
                    </div>
                    
                    <div class="stat-card combustivel">
                        <h3>Litros Abastecidos</h3>
                        <div class="value">${dadosCombustivel.totalLitros.toFixed(1)}<span class="unit">L</span></div>
                        <div class="sub-value">
                            ${dadosCombustivel.etanol > 0 ? `Etanol: ${dadosCombustivel.etanol.toFixed(1)}L` : ''}
                            ${dadosCombustivel.etanol > 0 && dadosCombustivel.gasolina > 0 ? ' | ' : ''}
                            ${dadosCombustivel.gasolina > 0 ? `Gasolina: ${dadosCombustivel.gasolina.toFixed(1)}L` : ''}
                        </div>
                    </div>
                    
                    <div class="stat-card combustivel">
                        <h3>Valor Gasto em Combustível</h3>
                        <div class="value">R$ ${dadosCombustivel.totalValor.toFixed(2)}</div>
                        <div class="sub-value">${dadosCombustivel.quantidadeAbastecimentos} abastecimento(s)</div>
                    </div>
                    
                    <div class="stat-card combustivel">
                        <h3>Média de Consumo</h3>
                        <div class="value">${mediaConsumo}<span class="unit">km/L</span></div>
                        <div class="sub-value">Custo/km: R$ ${custoPorKm}</div>
                    </div>
                </div>
                
                <!-- SEÇÃO: REGISTROS DE MISSÕES -->
                <h2 class="section-title">📋 REGISTROS DE MISSÕES - ${mesFormatado}</h2>
                <div class="table-container">
                    ${registros.length > 0 ? `
                    <table>
                        <thead>
                            <tr>
                                <th>Data</th>
                                <th>Hora Saída</th>
                                <th>Hora Retorno</th>
                                <th>Motorista</th>
                                <th>Matrícula</th>
                                <th>Emprego/Missão</th>
                                <th>KM Inicial</th>
                                <th>KM Final</th>
                                <th>KM Percorrido</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${registros.map(registro => {
                                const motorista = this.motoristas.find(m => m.id === registro.motorista_id);
                                const kmInicial = parseFloat(registro.km_inicial) || 0;
                                const kmFinal = parseFloat(registro.km_final) || 0;
                                const kmPercorrido = registro.km_final ? (kmFinal - kmInicial) : 0;
                                
                                return `
                                    <tr>
                                        <td>${this.formatarDataDoBanco(registro.data_inicial)}</td>
                                        <td>${registro.hora_inicial}</td>
                                        <td>${registro.hora_final || '-'}</td>
                                        <td>${motorista ? `${motorista.graduacao || ''} ${motorista.nome_guerra || ''}`.trim() : 'N/E'}</td>
                                        <td>${motorista?.matricula || 'N/E'}</td>
                                        <td>${registro.emprego_missao || '-'}</td>
                                        <td>${registro.km_inicial}</td>
                                        <td>${registro.km_final || '-'}</td>
                                        <td>${registro.km_final ? kmPercorrido.toFixed(1) : '-'}</td>
                                        <td>
                                            <span class="status-badge ${registro.km_final ? 'status-finalizada' : 'status-ativo'}">
                                                ${registro.km_final ? 'Finalizada' : 'Em Andamento'}
                                            </span>
                                        </td>
                                    </tr>
                                `;
                            }).join('')}
                            
                            <tr style="background: #e8eeff; font-weight: bold;">
                                <td colspan="7" style="text-align: right;">TOTAIS DO MÊS:</td>
                                <td>-</td>
                                <td>${totalKmPercorrido.toFixed(1)} km</td>
                                <td>-</td>
                            </tr>
                        </tbody>
                    </table>
                    ` : `
                    <div class="no-data">
                        <p>Nenhuma missão registrada para este mês.</p>
                    </div>
                    `}
                </div>
                
                <!-- SEÇÃO: REGISTROS DE ABASTECIMENTO -->
                <h2 class="section-title combustivel">⛽ REGISTROS DE ABASTECIMENTO - ${mesFormatado}</h2>
                <div class="table-container">
                    ${dadosCombustivel.detalhes.length > 0 ? `
                    <table class="table-combustivel">
                        <thead>
                            <tr>
                                <th>Data</th>
                                <th>Hora</th>
                                <th>Combustível</th>
                                <th>Litros</th>
                                <th>Valor Unitário</th>
                                <th>Valor Total</th>
                                <th>Posto</th>
                                <th>KM</th>
                                <th>Motorista</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${dadosCombustivel.detalhes.map(detalhe => {
                                const badgeClass = detalhe.combustivel.includes('ETANOL') ? 'badge-etanol' : 
                                                  detalhe.combustivel.includes('GASOLINA') ? 'badge-gasolina' : 
                                                  detalhe.combustivel.includes('DIESEL') ? 'badge-diesel' : '';
                                
                                return `
                                    <tr>
                                        <td>${detalhe.data}</td>
                                        <td>${detalhe.hora}</td>
                                        <td>
                                            <span class="combustivel-badge ${badgeClass}">
                                                ${detalhe.combustivel}
                                            </span>
                                        </td>
                                        <td>${detalhe.litros.toFixed(1)}L</td>
                                        <td>R$ ${detalhe.valorPorLitro}</td>
                                        <td>R$ ${detalhe.valor.toFixed(2)}</td>
                                        <td>${detalhe.posto}</td>
                                        <td>${detalhe.km}</td>
                                        <td>${detalhe.motorista}</td>
                                    </tr>
                                `;
                            }).join('')}
                            
                            <tr style="background: #fff8f0; font-weight: bold;">
                                <td colspan="3" style="text-align: right;">TOTAIS DO MÊS:</td>
                                <td>${dadosCombustivel.totalLitros.toFixed(1)}L</td>
                                <td>-</td>
                                <td>R$ ${dadosCombustivel.totalValor.toFixed(2)}</td>
                                <td colspan="3"></td>
                            </tr>
                        </tbody>
                    </table>
                    ` : `
                    <div class="no-data">
                        <p>Nenhum abastecimento registrado para este mês.</p>
                    </div>
                    `}
                </div>
                
                <!-- SEÇÃO: RESUMO FINANCEIRO -->
                ${dadosCombustivel.totalLitros > 0 && totalKmPercorrido > 0 ? `
                <h2 class="section-title combustivel">💰 RESUMO FINANCEIRO</h2>
                <div class="stats-grid" style="grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));">
                    <div class="stat-card combustivel">
                        <h3>Custo Operacional por KM</h3>
                        <div class="value">R$ ${custoPorKm}<span class="unit">/km</span></div>
                        <div class="sub-value">Baseado em R$ ${dadosCombustivel.totalValor.toFixed(2)} / ${totalKmPercorrido.toFixed(1)} km</div>
                    </div>
                    
                    <div class="stat-card combustivel">
                        <h3>Eficiência do Combustível</h3>
                        <div class="value">${mediaConsumo}<span class="unit">km/L</span></div>
                        <div class="sub-value">${totalKmPercorrido.toFixed(1)} km / ${dadosCombustivel.totalLitros.toFixed(1)} L</div>
                    </div>
                    
                    <div class="stat-card combustivel">
                        <h3>Custo Diário Médio</h3>
                        <div class="value">R$ ${totalDiasTrabalhados > 0 ? (dadosCombustivel.totalValor / totalDiasTrabalhados).toFixed(2) : '0.00'}</div>
                        <div class="sub-value">Por dia de utilização</div>
                    </div>
                </div>
                ` : ''}
                
                <div class="footer">
                    <p>Gerado em: ${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString('pt-BR')}</p>
                    <p>Sistema de Controle de Frota - ${new Date().getFullYear()}</p>
                </div>
            </div>
            
            <script>
                // Função auxiliar para formatação de data
                function formatarData(dataStr) {
                    if (!dataStr) return '-';
                    const [ano, mes, dia] = dataStr.split('-');
                    return \`\${dia}/\${mes}/\${ano}\`;
                }
            </script>
        </body>
        </html>
    `;
    
    novaJanela.document.write(html);
    novaJanela.document.close();
}

// FUNÇÃO AUXILIAR: Formatar nome do combustível para exibição
formatarCombustivel(tipo) {
    const formatos = {
        'GASOLINA': 'Gasolina',
        'GASOLINA_ADITIVADA': 'Gasolina Aditivada',
        'ETANOL': 'Etanol',
        'DIESEL': 'Diesel',
        'DIESEL_S10': 'Diesel S10'
    };
    return formatos[tipo] || tipo;
}

// FUNÇÃO AUXILIAR: Converter hora para minutos
converterHoraParaMinutos(horaStr) {
    if (!horaStr) return 0;
    
    const [horas, minutos] = horaStr.split(':').map(Number);
    return horas * 60 + minutos;
}
	
//########################################################################################################
// COMPLEMENTO PARA GERA O MAPA DA VIATURA, AQUI ADICIONAMOS AS VERIFICAÇÃO DOS DADOS DOS COMBUSTIVEIS.	
	
// FUNÇÃO: Calcular consumo de combustível da viatura por mês (CORRIGIDA)
calcularConsumoCombustivelViatura(placa, mesReferencia) {
    try {
        // Parse do mês selecionado
        const [ano, mesNum] = mesReferencia.split('-');
        const dataInicio = new Date(ano, mesNum - 1, 1);
        const dataFim = new Date(ano, mesNum, 0); // Último dia do mês
        
        // Encontrar viatura pela placa
        const viatura = this.viaturas.find(v => v.placa === placa);
        if (!viatura) {
            return { totalLitros: 0, totalValor: 0, etanol: 0, gasolina: 0, detalhes: [], quantidadeAbastecimentos: 0 };
        }
        
        // Filtrar abastecimentos da viatura no mês selecionado
        const abastecimentosFiltrados = this.abastecimentos.filter(abastecimento => {
            const abastecimentoViatura = this.viaturas.find(v => v.id === abastecimento.viatura_id);
            if (!abastecimentoViatura || abastecimentoViatura.placa !== placa) {
                return false;
            }
            
            // Verificar se a data está dentro do mês selecionado
            const dataAbastecimento = new Date(abastecimento.data_abastecimento);
            return dataAbastecimento >= dataInicio && dataAbastecimento <= dataFim;
        });
        
        // Calcular totais
        let totalLitros = 0;
        let totalValor = 0;
        let etanolLitros = 0;
        let gasolinaLitros = 0;
        let dieselLitros = 0;
        
        // Detalhes por abastecimento
        const detalhesAbastecimentos = abastecimentosFiltrados.map(abastecimento => {
            const litros = parseFloat(abastecimento.litros) || 0;
            const valor = parseFloat(abastecimento.valor_total) || 0;
            const combustivel = abastecimento.combustivel || '';
            
            totalLitros += litros;
            totalValor += valor;
            
            // Classificar por tipo de combustível
            if (combustivel.includes('ETANOL')) {
                etanolLitros += litros;
            } else if (combustivel.includes('GASOLINA')) {
                gasolinaLitros += litros;
            } else if (combustivel.includes('DIESEL')) {
                dieselLitros += litros;
            }
            
            // Buscar motorista
            const motorista = this.motoristas.find(m => m.id === abastecimento.motorista_id);
            const motoristaNome = motorista ? `${motorista.graduacao || ''} ${motorista.nome_guerra || ''}`.trim() : 'N/E';
            
            // Calcular valor por litro
            const valorPorLitro = litros > 0 ? (valor / litros).toFixed(3) : '0.000';
            
            return {
                data: this.formatarDataDoBanco(abastecimento.data_abastecimento),
                hora: abastecimento.hora_abastecimento,
                combustivel: combustivel,
                litros: litros,
                valor: valor,
                posto: abastecimento.posto || 'N/E',
                km: abastecimento.km_abastecimento || 'N/E',
                motorista: motoristaNome,
                valorPorLitro: valorPorLitro
            };
        });
        
        return {
            totalLitros: totalLitros,
            totalValor: totalValor,
            etanol: etanolLitros,
            gasolina: gasolinaLitros,
            diesel: dieselLitros,
            detalhes: detalhesAbastecimentos,
            quantidadeAbastecimentos: abastecimentosFiltrados.length
        };
        
    } catch (error) {
        console.error('Erro ao calcular consumo de combustível:', error);
        return { 
            totalLitros: 0, 
            totalValor: 0, 
            etanol: 0, 
            gasolina: 0, 
            diesel: 0,
            detalhes: [], 
            quantidadeAbastecimentos: 0 
        };
    }
}

// FUNÇÃO: Calcular média de consumo (km/l)
calcularMediaConsumo(kmTotal, litrosTotal) {
    if (!litrosTotal || litrosTotal <= 0) return 0;
    return (kmTotal / litrosTotal).toFixed(1);
}

// FUNÇÃO: Calcular custo por quilômetro
calcularCustoPorKm(valorTotal, kmTotal) {
    if (!kmTotal || kmTotal <= 0) return 0;
    return (valorTotal / kmTotal).toFixed(2);
}


	
	
	
	
	
	
	
	// VERSÃO ALTERNATIVA - Exclusão direta
	async excluirAvariaDireta(avariaId) {
		console.log('🔍 [excluirAvariaDireta] Iniciando:', avariaId);
		
		if (!confirm('Tem certeza que deseja excluir esta comunicação de avaria?\n\n⚠️ Esta ação não pode ser desfeita.')) {
			return;
		}

		try {
			// Chamada direta SEM DataService
			const response = await fetch('./api/api.php?action=deleteAvaria', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({ id: avariaId })
			});
			
			const responseText = await response.text();
			console.log('🔍 [excluirAvariaDireta] Resposta bruta:', responseText);
			
			let result;
			try {
				result = JSON.parse(responseText);
			} catch (e) {
				result = { success: true, message: 'Excluído (resposta não JSON)' };
			}
			
			// Remover localmente independente da resposta
			this.avarias = this.avarias.filter(a => a.id !== avariaId);
			await this.loadVisualizarAvariasPage(document.getElementById('contentArea'));
			
			// Mostrar mensagem baseada na resposta
			if (result.success || response.ok) {
				alert('✅ Comunicação de avaria excluída com sucesso!');
			} else {
				alert('✅ Comunicação removida localmente. ' + 
					  (result.message ? 'Servidor: ' + result.message : ''));
			}
			
		} catch (error) {
			console.error('❌ [excluirAvariaDireta] Erro:', error);
			
			// Mesmo com erro, remove localmente
			this.avarias = this.avarias.filter(a => a.id !== avariaId);
			await this.loadVisualizarAvariasPage(document.getElementById('contentArea'));
			
			alert('✅ Comunicação removida localmente. Erro de conexão com servidor.');
		}
	}
}

// Inicializar sistema quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('dashboard.html')) {
        window.frotaSystem = new FrotaSystem();
        
        // Adicionar event listener para o formulário de fechar mapa
        const formFecharMapa = document.getElementById('formFecharMapa');
        if (formFecharMapa) {
            formFecharMapa.addEventListener('submit', function(e) {
                e.preventDefault();
                if (typeof frotaSystem !== 'undefined') {
                    frotaSystem.fecharMapa();
                }
            });
        }

        // Fechar modal ao clicar fora
        const modal = document.getElementById('modalFecharMapa');
        if (modal) {
            modal.addEventListener('click', function(e) {
                if (e.target === this) {
                    if (typeof frotaSystem !== 'undefined') {
                        frotaSystem.fecharModalFecharMapa();
                    }
                }
            });
        }
    }
});