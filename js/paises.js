// API de Países para Moliendo Maní
class PaisesAPI {
    constructor() {
        this.baseUrl = 'https://restcountries.com/v3.1';
        this.cache = new Map();
        this.cacheDuration = 24 * 60 * 60 * 1000; // 24 horas en milisegundos
    }

    // Obtener todos los países con información básica
    async obtenerPaises() {
        const cacheKey = 'all_countries';
        const cachedData = this.getFromCache(cacheKey);
        
        if (cachedData) {
            return cachedData;
        }

        try {
            const response = await fetch(`${this.baseUrl}/all?fields=name,flags,cca2,translations`);
            if (!response.ok) {
                throw new Error('Error al obtener los países');
            }
            
            const paises = await response.json();
            this.saveToCache(cacheKey, paises);
            return paises;
        } catch (error) {
            console.error('Error en la API de países:', error);
            return [];
        }
    }

    // Buscar país por nombre
    async buscarPaisPorNombre(nombre) {
        const cacheKey = `country_${nombre.toLowerCase()}`;
        const cachedData = this.getFromCache(cacheKey);
        
        if (cachedData) {
            return cachedData;
        }

        try {
            const response = await fetch(`${this.baseUrl}/name/${encodeURIComponent(nombre)}`);
            if (!response.ok) {
                throw new Error('País no encontrado');
            }
            
            const data = await response.json();
            this.saveToCache(cacheKey, data);
            return data;
        } catch (error) {
            console.error('Error al buscar el país:', error);
            return null;
        }
    }

    // Obtener información detallada de un país por su código
    async obtenerDetallePais(codigoPais) {
        const cacheKey = `country_details_${codigoPais}`;
        const cachedData = this.getFromCache(cacheKey);
        
        if (cachedData) {
            return cachedData;
        }

        try {
            const response = await fetch(`${this.baseUrl}/alpha/${codiso}`);
            if (!response.ok) {
                throw new Error('País no encontrado');
            }
            
            const data = await response.json();
            this.saveToCache(cacheKey, data);
            return data;
        } catch (error) {
            console.error('Error al obtener detalles del país:', error);
            return null;
        }
    }

    // Obtener países por región
    async obtenerPaisesPorRegion(region) {
        const cacheKey = `region_${region.toLowerCase()}`;
        const cachedData = this.getFromCache(cacheKey);
        
        if (cachedData) {
            return cachedData;
        }

        try {
            const response = await fetch(`${this.baseUrl}/region/${region}`);
            if (!response.ok) {
                throw new Error('Región no encontrada');
            }
            
            const paises = await response.json();
            this.saveToCache(cacheKey, paises);
            return paises;
        } catch (error) {
            console.error('Error al obtener países por región:', error);
            return [];
        }
    }

    // Obtener recetas típicas de un país
    async obtenerRecetasTipicas(codigoPais) {
        // Esta es una implementación de ejemplo que podría conectarse a una API de recetas
        // Por ahora, devolvemos datos de ejemplo basados en el país
        const recetasPorPais = {
            'IT': [
                { nombre: 'Pasta Carbonara', tipo: 'Plato Principal' },
                { nombre: 'Pizza Margherita', tipo: 'Plato Principal' },
                { nombre: 'Tiramisú', tipo: 'Postre' }
            ],
            'MX': [
                { nombre: 'Tacos al Pastor', tipo: 'Plato Principal' },
                { nombre: 'Mole Poblano', tipo: 'Plato Principal' },
                { nombre: 'Chiles en Nogada', tipo: 'Plato Principal' }
            ],
            'JP': [
                { nombre: 'Sushi', tipo: 'Plato Principal' },
                { nombre: 'Ramen', tipo: 'Sopa' },
                { nombre: 'Tempura', tipo: 'Entrante' }
            ],
            'ES': [
                { nombre: 'Paella Valenciana', tipo: 'Plato Principal' },
                { nombre: 'Tortilla Española', tipo: 'Aperitivo' },
                { nombre: 'Gazpacho', tipo: 'Sopa Fría' }
            ]
            // Podemos agregar más países según sea necesario
        };

        return recetasPorPais[codigoPais] || [
            { nombre: 'No hay recetas específicas registradas', tipo: 'General' }
        ];
    }

    // Obtener información nutricional típica por país (datos de ejemplo)
    async obtenerInfoNutricional(codigoPais) {
        const infoNutricional = {
            'IT': {
                caloriasPromedio: 2000,
                platoTipico: 'Pasta',
                ingredientesComunes: ['Tomate', 'Aceite de Oliva', 'Ajo', 'Albahaca', 'Queso Parmesano']
            },
            'MX': {
                caloriasPromedio: 2200,
                platoTipico: 'Tacos',
                ingredientesComunes: ['Maíz', 'Chile', 'Aguacate', 'Frijoles', 'Cilantro']
            },
            'JP': {
                caloriasPromedio: 1900,
                platoTipico: 'Arroz',
                ingredientesComunes: ['Arroz', 'Pescado', 'Algas', 'Salsa de Soja', 'Jengibre']
            },
            'ES': {
                caloriasPromedio: 2100,
                platoTipico: 'Paella',
                ingredientesComunes: ['Arroz', 'Azafrán', 'Pollo', 'Conejo', 'Judías']
            }
        };

        return infoNutricional[codiso] || {
            caloriasPromedio: 2000,
            platoTipico: 'No especificado',
            ingredientesComunes: []
        };
    }

    // Métodos auxiliares para el caché
    getFromCache(key) {
        const item = this.cache.get(key);
        if (!item) return null;
        
        const now = new Date().getTime();
        if (now > item.expiry) {
            this.cache.delete(key);
            return null;
        }
        
        return item.data;
    }

    saveToCache(key, data) {
        const now = new Date().getTime();
        this.cache.set(key, {
            data,
            expiry: now + this.cacheDuration
        });
    }
}

// Crear una instancia global de la API de países
window.paisesAPI = new PaisesAPI();

// Inicializar el selector de países
function inicializarSelectorPaises(elementId, onCountrySelect) {
    const selector = document.getElementById(elementId);
    if (!selector) return;

    // Mostrar indicador de carga
    selector.innerHTML = '<option value="">Cargando países...</option>';

    // Cargar la lista de países
    window.paisesAPI.obtenerPaises()
        .then(paises => {
            // Ordenar países alfabéticamente por nombre en español
            paises.sort((a, b) => {
                const nombreA = a.translations.spa?.common || a.name.common;
                const nombreB = b.translations.spa?.common || b.name.common;
                return nombreA.localeCompare(nombreB);
            });

            // Limpiar el selector
            selector.innerHTML = '<option value="">Selecciona un país</option>';

            // Agregar opción para mostrar todos los países
            selector.innerHTML += '<option value="all">Todos los países</option>';

            // Agregar países al selector
            paises.forEach(pais => {
                const nombre = pais.translations.spa?.common || pais.name.common;
                const codigo = pais.cca2;
                const bandera = pais.flags?.png || '';
                
                const option = document.createElement('option');
                option.value = codigo;
                option.textContent = nombre;
                option.dataset.flag = bandera;
                selector.appendChild(option);
            });

            // Manejar el evento de cambio
            selector.addEventListener('change', async (e) => {
                const codigoPais = e.target.value;
                if (codigoPais && codigoPais !== 'all') {
                    const paisSeleccionado = paises.find(p => p.cca2 === codigoPais);
                    if (paisSeleccionado && typeof onCountrySelect === 'function') {
                        // Obtener información adicional del país
                        const infoAdicional = await window.paisesAPI.obtenerRecetasTipicas(codigoPais);
                        onCountrySelect({
                            codigo: codigoPais,
                            nombre: paisSeleccionado.translations.spa?.common || paisSeleccionado.name.common,
                            bandera: paisSeleccionado.flags?.png || '',
                            recetasTipicas: infoAdicional
                        });
                    }
                } else if (codigoPais === 'all' && typeof onCountrySelect === 'function') {
                    onCountrySelect(null); // Mostrar todas las recetas
                }
            });
        })
        .catch(error => {
            console.error('Error al cargar los países:', error);
            selector.innerHTML = '<option value="">Error al cargar los países</option>';
        });
}
