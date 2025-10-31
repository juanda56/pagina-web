// API de Traducción
class Traductor {
    constructor(apiKey = '') {
        this.apiKey = apiKey;
        this.supportedLanguages = [
            { code: 'es', name: 'Español' },
            { code: 'en', name: 'Inglés' },
            { code: 'fr', name: 'Francés' },
            { code: 'de', name: 'Alemán' },
            { code: 'it', name: 'Italiano' },
            { code: 'pt', name: 'Portugués' },
            { code: 'ru', name: 'Ruso' },
            { code: 'zh', name: 'Chino' },
            { code: 'ja', name: 'Japonés' },
            { code: 'ar', name: 'Árabe' }
        ];
        this.defaultSourceLang = 'es';
        this.defaultTargetLang = 'en';
    }

    // Establecer la clave de la API
    setApiKey(apiKey) {
        this.apiKey = apiKey;
    }

    // Obtener idiomas soportados
    getSupportedLanguages() {
        return this.supportedLanguages;
    }

    // Traducir texto usando la API de Google Translate
    async translateText(text, targetLang = this.defaultTargetLang, sourceLang = this.defaultSourceLang) {
        if (!text || !targetLang) {
            throw new Error('Texto e idioma de destino son requeridos');
        }

        // Si el texto está vacío, devolver texto vacío
        if (text.trim() === '') {
            return '';
        }

        // Si el idioma de origen y destino son iguales, devolver el texto original
        if (sourceLang === targetLang) {
            return text;
        }

        try {
            // Verificar si se proporcionó una clave de API
            if (!this.apiKey) {
                console.warn('Advertencia: No se proporcionó una clave de API. Usando traducción simulada.');
                return this.simulateTranslation(text, targetLang, sourceLang);
            }

            // Usar la API de Google Translate
            const url = `https://translation.googleapis.com/language/translate/v2?key=${this.apiKey}`;
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    q: text,
                    target: targetLang,
                    source: sourceLang,
                    format: 'text'
                })
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error?.message || 'Error en la traducción');
            }

            const data = await response.json();
            return data.data.translations[0].translatedText;
        } catch (error) {
            console.error('Error al traducir:', error);
            // En caso de error, devolver el texto original
            return text;
        }
    }

    // Traducir múltiples textos a la vez
    async translateMultiple(texts, targetLang, sourceLang = this.defaultSourceLang) {
        if (!Array.isArray(texts)) {
            throw new Error('Se esperaba un array de textos');
        }

        // Si no hay textos, devolver array vacío
        if (texts.length === 0) {
            return [];
        }

        try {
            // Si no hay clave de API, usar traducción simulada
            if (!this.apiKey) {
                console.warn('Advertencia: No se proporcionó una clave de API. Usando traducción simulada.');
                const translations = [];
                for (const text of texts) {
                    const translation = await this.simulateTranslation(text, targetLang, sourceLang);
                    translations.push(translation);
                }
                return translations;
            }

            // Usar la API de Google Translate para múltiples textos
            const url = `https://translation.googleapis.com/language/translate/v2?key=${this.apiKey}`;
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    q: texts,
                    target: targetLang,
                    source: sourceLang,
                    format: 'text'
                })
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error?.message || 'Error en la traducción');
            }

            const data = await response.json();
            return data.data.translations.map(t => t.translatedText);
        } catch (error) {
            console.error('Error al traducir múltiples textos:', error);
            // En caso de error, devolver los textos originales
            return texts;
        }
    }

    // Detectar el idioma del texto (usando la API de Google)
    async detectLanguage(text) {
        if (!text || typeof text !== 'string' || text.trim() === '') {
            return this.defaultSourceLang;
        }

        try {
            // Si no hay clave de API, devolver idioma por defecto
            if (!this.apiKey) {
                console.warn('Advertencia: No se proporcionó una clave de API. No se puede detectar el idioma.');
                return this.defaultSourceLang;
            }

            const url = `https://translation.googleapis.com/language/translate/v2/detect?key=${this.apiKey}`;
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    q: text
                })
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error?.message || 'Error al detectar el idioma');
            }

            const data = await response.json();
            return data.data.detections[0][0].language;
        } catch (error) {
            console.error('Error al detectar el idioma:', error);
            return this.defaultSourceLang;
        }
    }

    // Traducción simulada para pruebas (sin conexión)
    simulateTranslation(text, targetLang, sourceLang) {
        // Simular un retraso de red
        return new Promise(resolve => {
            setTimeout(() => {
                // Solo simulamos la traducción de español a inglés y viceversa
                if ((sourceLang === 'es' && targetLang === 'en') || 
                    (sourceLang === 'en' && targetLang === 'es')) {
                    const translations = {
                        'hola': 'hello',
                        'mundo': 'world',
                        'receta': 'recipe',
                        'cocina': 'kitchen',
                        'ingredientes': 'ingredients',
                        'instrucciones': 'instructions',
                        'tiempo de preparación': 'preparation time',
                        'dificultad': 'difficulty',
                        'fácil': 'easy',
                        'medio': 'medium',
                        'difícil': 'hard',
                        'porciones': 'servings',
                        'agregar': 'add',
                        'editar': 'edit',
                        'eliminar': 'delete',
                        'guardar': 'save',
                        'cancelar': 'cancel',
                        'buscar': 'search',
                        'inicio': 'home',
                        'recetas': 'recipes',
                        'categorías': 'categories',
                        'acerca de': 'about',
                        'contacto': 'contact',
                        'configuración': 'settings',
                        'cerrar sesión': 'logout'
                    };

                    // Traducir palabras individuales
                    let result = text;
                    for (const [es, en] of Object.entries(translations)) {
                        if (sourceLang === 'es' && targetLang === 'en') {
                            result = result.replace(new RegExp(es, 'gi'), en);
                        } else if (sourceLang === 'en' && targetLang === 'es') {
                            result = result.replace(new RegExp(en, 'gi'), es);
                        }
                    }
                    
                    resolve(result || text);
                } else {
                    // Para otros idiomas, devolver el texto con un prefijo
                    resolve(`[${targetLang.toUpperCase()}] ${text}`);
                }
            }, 300); // Retraso simulado de 300ms
        });
    }
}

// Crear una instancia global del traductor
window.traductor = new Traductor();

// Función para inicializar el selector de idioma
function initLanguageSelector() {
    const languageSelector = document.createElement('div');
    languageSelector.className = 'language-selector';
    languageSelector.innerHTML = `
        <select id="languageSelect" class="form-control">
            <option value="es">Español</option>
            <option value="en">English</option>
            <option value="fr">Français</option>
            <option value="de">Deutsch</option>
            <option value="it">Italiano</option>
        </select>
    `;

    // Insertar el selector de idioma en el encabezado
    const header = document.querySelector('header');
    if (header) {
        header.appendChild(languageSelector);
    }

    // Manejar el cambio de idioma
    const select = languageSelector.querySelector('select');
    if (select) {
        // Cargar el idioma guardado o usar el predeterminado
        const savedLang = localStorage.getItem('preferredLanguage') || navigator.language.substring(0, 2);
        if (savedLang) {
            select.value = savedLang;
        }

        select.addEventListener('change', (e) => {
            const lang = e.target.value;
            localStorage.setItem('preferredLanguage', lang);
            translatePage(lang);
        });
    }
}

// Función para traducir toda la página
async function translatePage(targetLang) {
    // Elementos a traducir (puedes personalizar estos selectores según tu HTML)
    const elements = document.querySelectorAll('[data-translate]');
    
    // Obtener todos los textos únicos para traducir
    const textsToTranslate = [];
    const elementsMap = [];
    
    elements.forEach(element => {
        // Solo traducir si el elemento tiene texto
        if (element.textContent.trim()) {
            textsToTranslate.push(element.textContent.trim());
            elementsMap.push(element);
        }
    });
    
    if (textsToTranslate.length === 0) return;
    
    try {
        // Traducir todos los textos a la vez
        const translations = await window.traductor.translateMultiple(textsToTranslate, targetLang);
        
        // Actualizar los elementos con las traducciones
        elementsMap.forEach((element, index) => {
            if (translations[index]) {
                element.textContent = translations[index];
            }
        });
        
        // Actualizar el atributo lang del HTML
        document.documentElement.lang = targetLang;
        
        console.log('Página traducida al', targetLang);
    } catch (error) {
        console.error('Error al traducir la página:', error);
    }
}

// Inicializar el selector de idioma cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    initLanguageSelector();
    
    // Traducir la página al idioma guardado o detectado
    const savedLang = localStorage.getItem('preferredLanguage') || navigator.language.substring(0, 2);
    if (savedLang && savedLang !== 'es') { // No es necesario traducir si ya está en español
        translatePage(savedLang);
    }
});
