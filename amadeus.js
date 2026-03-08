/**
 * SIMULADOR AMADEUS - SISTEMA DE RESERVAS TURÍSTICAS
 * 
 * Copyright (c) 2026 Salieri Development Team
 * Licencia: MIT (https://opensource.org/licenses/MIT)
 * 
 * Este archivo contiene la lógica principal del simulador Amadeus,
 * emulando los comandos y funcionalidades básicas de un GDS real
 * (Global Distribution System) para fines educativos.
 * 
 * Características principales:
 * - Solicitud de disponibilidad de vuelos (AN/AVL)
 * - Venta de segmentos (SS)
 * - Nominación de pasajeros (NM)
 * - Gestión de time limits (TK)
 * - Firma y cierre de reservas (RF, ET, ER)
 * - Decodificación de códigos (DAC, DNA)
 * 
 * Emulador educativo de terminal de GDS
 * v1.1.2 - Fix: soporte AN[día][mes][destino] intuitivo
 */

class AmadeusSimulator {
    constructor() {
        this.output = document.getElementById('output');
        this.commandInput = document.getElementById('commandInput');
        this.pnrStatus = document.getElementById('pnrStatus');

        // Estado actual de la sesión
        this.pnr = null;
        this.passengers = [];
        this.segments = [];
        this.timeLimit = null;
        this.signed = false;

        // Base de datos efímera
        this.flights = {
            'MAY': [
                { origin: 'MAD', destination: 'BUE', date: '20MAY26', airline: 'IB', flight: '650', time: '08:00', duration: '11:00', class: ['J', 'C', 'Y'], seats: { 'J': 5, 'C': 8, 'Y': 150 } },
                { origin: 'MAD', destination: 'BUE', date: '20MAY26', airline: 'IB', flight: '651', time: '14:00', duration: '11:00', class: ['J', 'C', 'Y'], seats: { 'J': 5, 'C': 8, 'Y': 150 } },
                { origin: 'MAD', destination: 'BUE', date: '20MAY26', airline: 'AR', flight: '9000', time: '09:30', duration: '11:30', class: ['J', 'C', 'Y'], seats: { 'J': 3, 'C': 10, 'Y': 200 } },
            ],
            'JUN': [
                { origin: 'MAD', destination: 'BUE', date: '15JUN26', airline: 'IB', flight: '652', time: '08:00', duration: '11:00', class: ['J', 'C', 'Y'], seats: { 'J': 5, 'C': 8, 'Y': 150 } },
            ]
        };

        this.airlines = {
            'IB': 'IBERIA',
            'AR': 'AEROLINEAS ARGENTINAS',
            'BA': 'BRITISH AIRWAYS',
            'AA': 'AMERICAN AIRLINES',
            'LH': 'LUFTHANSA'
        };

        this.airports = {
            'MAD': 'MADRID',
            'BUE': 'BUENOS AIRES',
            'BCN': 'BARCELONA',
            'AQP': 'AREQUIPA',
            'JFK': 'NEW YORK',
            'CDG': 'PARIS',
            'LHR': 'LONDON'
        };

        this.init();
    }

    init() {
        this.commandInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.processCommand();
            }
        });

        // Convertir entrada a mayúsculas automáticamente
        this.commandInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.toUpperCase();
        });

        this.showWelcome();
    }

    showWelcome() {
        this.addOutput('system-message', `
╔═══════════════════════════════════════════════════════════╗
║          AMADEUS - GLOBAL DISTRIBUTION SYSTEM             ║
║      SISTEMA DE RESERVAS TURÍSTICAS - VERSIÓN 1.0        ║
║                                                           ║
║  Bienvenido al simulador educativo de terminal Amadeus   ║
║                                                           ║
║  Escriba HELP para ver los comandos disponibles           ║
║  Pulse ENTER después de cada comando                     ║
║                                                           ║
║  Formatos básicos:                                        ║
║  • AVL: Disponibilidad (ej: AN20MAYBUE)                  ║
║  • SS: Venta de segmento                                 ║
║  • NM: Nominación (ej: NM1FISCHER/VALERIA)              ║
║  • TK: Time limit                                        ║
║  • RF: Firmar reserva                                    ║
║  • ET/ER: Cerrar reserva                                 ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
        `);
    }

    addOutput(className, text) {
        const line = document.createElement('div');
        line.className = className;
        line.textContent = text;
        this.output.appendChild(line);
        this.output.scrollTop = this.output.scrollHeight;
    }

    processCommand() {
        const command = this.commandInput.value.trim().toUpperCase();
        this.commandInput.value = '';

        if (!command) return;

        // Mostrar comando
        this.addOutput('command', `A> ${command}`);

        // Procesar comando
        if (command === 'HELP') {
            this.showHelp();
        } else if (command === 'CLEAR') {
            this.output.innerHTML = '';
        } else if (command.startsWith('AN')) {
            this.handleAVL(command);
        } else if (command.startsWith('AVL')) {
            // AVL es alias para AN (compatibilidad)
            const anCommand = command.replace('AVL', 'AN');
            this.handleAVL(anCommand);
        } else if (command.startsWith('SS')) {
            this.handleSS(command);
        } else if (command.startsWith('NM')) {
            this.handleNM(command);
        } else if (command.startsWith('TK')) {
            this.handleTK(command);
        } else if (command === 'RF') {
            this.handleRF();
        } else if (command === 'ET') {
            this.handleET();
        } else if (command === 'ER') {
            this.handleER();
        } else if (command === 'IG') {
            this.handleIG();
        } else if (command === 'DAC' || command.startsWith('DAC')) {
            this.handleDAC(command);
        } else if (command === 'DNA' || command.startsWith('DNA')) {
            this.handleDNA(command);
        } else {
            this.addOutput('error', 'ERROR: COMANDO NO RECONOCIDO. Escriba HELP para ayuda.');
        }

        this.updatePNRStatus();
    }

    showHelp() {
        this.addOutput('response', `
COMANDOS DISPONIBLES EN AMADEUS:

CODIFICACION Y DECODIFICACION:
  DAC[codigo]     - Decodificar ciudad/aeropuerto (ej: DACCBA)
  DNA[codigo]     - Decodificar aerolinea (ej: DNAIB)

CREACION DE PNR:
  AN[pax][fecha][origen][destino] - Solicitud de disponibilidad
                    Formato: AN[pax][fecha][origen][destino]
                    Ejemplo: AN20MAYBUE (1 pasajero, 20 mayo, MAD a BUE)
                    Ejemplo: AN215JUNMADCBA (2 pasajeros, 15 junio, MAD a CBA)
                    Tambien valido: AVL20MAYBUE (alias de AN)
  
  SS<línea>       - Venta de segmento (después de AVL)
                    Ej: SS1 (selecciona 1er vuelo disponible)
  
  NM<formato>     - Nominación de pasajero
                    Formato: NM1APELLIDO/NOMBRE
                    Ej: NM1FISCHER/VALERIA
                    NM2PEREZ/JOSE/MARIA (dos pasajeros)
                    NM1PEREZ/JOSE(INF/ANA) (adulto con infante)
  
  TK<fecha>       - Time limit (fecha de vencimiento)
                    Formato: TK20OCT26 (día mes año)
  
  RF<texto>       - Firmar reserva (antes de cerrar)
                    Ej: RF FISCHER
  
  ET              - Cerrar reserva (devuelve código PNR)
  ER              - Cerrar y desplegar reserva
  
  IG              - Ignorar cambios (deshacer últimos cambios)

GENERAL:
  CLEAR           - Limpiar pantalla
  HELP            - Este menú
        `);
    }

    handleAVL(command) {
        /**
         * Comando AN - Solicitud de Disponibilidad
         * Formatos soportados según manual Amadeus:
         * - AN[destino] - disponibilidad para hoy (ej: ANMAD)
         * - AN[día][mes][destino] - con fecha, origen=MAD por defecto (ej: AN20MAYBUE)
         * - AN[día][mes][año][origen][destino] - completo (ej: AN20MAY26MADBUE)
         * - AN[día][mes][año][origen][destino]/[filtro] - con filtro (ej: AN20MAY26MADBUE/IB)
         */

        // Expresión regular flexible para múltiples formatos
        const regexComplete = /^AN(\d{2})([A-Z]{3})(\d{2})?([A-Z]{3})([A-Z]{3})(?:\/(.+))?$/;
        const regexShort = /^AN(\d{2})([A-Z]{3})([A-Z]{3})(?:\/(.+))?$/;  // AN[día][mes][destino] con MAD por defecto
        const regexSimple = /^AN([A-Z]{3})$/;
        
        let match = null;
        let numPax = 1;
        let dateStr = '';
        let origin = '';
        let destination = '';
        let filter = null;
        let filterType = null;

        // Intentar formatos en orden: completo, corto, simple
        match = command.match(regexComplete);
        if (match) {
            // Formato: AN[día][mes][año][origen][destino] - COMPLETO
            const day = match[1];
            const month = match[2];
            const year = match[3] || '26'; // Default a 2026
            dateStr = `${day}${month}${year}`;
            origin = match[4];
            destination = match[5];
            filter = match[6];
        } else {
            match = command.match(regexShort);
            if (match) {
                // Formato: AN[día][mes][destino] - CORTO (origen=MAD por defecto)
                const day = match[1];
                const month = match[2];
                dateStr = `${day}${month}26`; // Asume 2026
                origin = 'MAD'; // Asume origen Madrid
                destination = match[3];
                filter = match[4];
            } else {
                match = command.match(regexSimple);
                if (match) {
                    // Formato: AN[destino] - disponibilidad para hoy
                    destination = match[1];
                    origin = 'MAD'; // Asume origen Madrid (ciudad hub)
                    dateStr = 'HOY'; // Hoy
                } else {
                    this.addOutput('error', 'ERROR: Formato incorrecto.');
                    this.addOutput('error', 'Formatos válidos:');
                    this.addOutput('error', '  ANMAD              - Disponibilidad a MAD hoy');
                    this.addOutput('error', '  AN20MAYBUE         - 20 mayo MAD→BUE');
                    this.addOutput('error', '  AN20MAY26MADBUE    - 20 mayo 2026 MAD→BUE (completo)');
                    this.addOutput('error', '  AN20MAYBUE/IB      - Con filtro (aerolínea, clase, hora)');
                    return;
                }
            }
        }

        // Determinar tipo de filtro
        if (filter) {
            if (/^\d+$/.test(filter)) {
                filterType = 'asientos';
            } else if (/^X/.test(filter)) {
                filterType = 'conexion';
            } else if (/^[A-Z]{2}$/.test(filter)) {
                filterType = 'aerolinea';
            } else if (/^[FCIJDZYBMH]$/.test(filter)) {
                filterType = 'clase';
            } else if (/^\d{4}$/.test(filter)) {
                filterType = 'horario';
            }
        }

        // Validar aeropuertos
        if (!this.airports[origin] || !this.airports[destination]) {
            this.addOutput('error', `ERROR: Código de aeropuerto inválido.`);
            this.addOutput('error', `Origen: ${origin} (${this.airports[origin] || 'desconocido'})`);
            this.addOutput('error', `Destino: ${destination} (${this.airports[destination] || 'desconocido'})`);
            return;
        }

        // Generar PNR temporal
        this.pnr = this.generatePNRCode();
        this.passengers = [];
        this.segments = [];

        // Buscar vuelos disponibles
        const monthCode = dateStr.substring(2, 5); // Extrae MES
        const availableFlights = this.flights[monthCode] || [];

        if (availableFlights.length === 0) {
            this.addOutput('response', `NO HAY DISPONIBILIDAD PARA LA FECHA ${dateStr}`);
            return;
        }

        // Filtrar vuelos según criterios
        let filteredFlights = availableFlights.filter(flight => 
            flight.origin === origin && flight.destination === destination
        );

        // Aplicar filtros adicionales si existen
        if (filter && filterType) {
            filteredFlights = filteredFlights.filter(flight => {
                switch (filterType) {
                    case 'aerolinea':
                        return flight.airline === filter;
                    case 'clase':
                        return flight.class.includes(filter);
                    case 'horario':
                        return flight.time.startsWith(filter.substring(0, 2));
                    case 'conexion':
                        // Simular conexiones
                        return true; // En versión mejorada
                    case 'asientos':
                        const minSeats = parseInt(filter.substring(1));
                        return flight.seats['Y'] >= minSeats;
                    default:
                        return true;
                }
            });
        }

        if (filteredFlights.length === 0) {
            this.addOutput('response', `NO HAY DISPONIBILIDAD SEGÚN LOS FILTROS ESPECIFICADOS.`);
            return;
        }

        // Mostrar encabezado
        this.addOutput('response', `
 DESPLIEGUE DE DISPONIBILIDAD
 ${this.airports[origin]} (${origin}) → ${this.airports[destination]} (${destination})
 FECHA: ${dateStr === 'HOY' ? 'HOY' : dateStr}
 ${filter ? `FILTRO: ${filter} (${filterType})` : ''}
 CÓDIGO PNR: ${this.pnr}
 
─────────────────────────────────────────────────────────────────────────
 LN  AER  VUELO SALIDA LLEGADA DURACION EQUIPO CLASES        ASIENTOS
─────────────────────────────────────────────────────────────────────────
        `);

        // Mostrar vuelos con estados de disponibilidad
        filteredFlights.forEach((flight, index) => {
            const lineNum = index + 1;
            const classAvailability = this.getClassAvailability(flight);
            
            this.addOutput('response', 
                ` ${lineNum.toString().padEnd(2)} ${flight.airline}  ${flight.flight.padEnd(5)} ` +
                `${flight.time} ${this.addHours(flight.time, flight.duration)} ${flight.duration.padEnd(7)} ` +
                `${flight.equipo ? flight.equipo : 'A320'} ${classAvailability.padEnd(13)} Y:${flight.seats['Y']}`
            );
        });

        this.addOutput('response', `
─────────────────────────────────────────────────────────────────────────
LEYENDA DE DISPONIBILIDAD:
  9 = 9+ asientos    8-1 = asientos exactos    L/W = Lista espera
  R = On Request     C/S = Cerrado/Agotado     X = Cancelado
 
PRÓXIMO PASO: SS[número de línea] para vender segmento
Ejemplo: SS1 (selecciona el primer vuelo)
        `);
    }

    /**
     * Obtiene los estados de disponibilidad de clases según estándar Amadeus
     */
    getClassAvailability(flight) {
        let availability = '';
        for (let class_ of flight.class) {
            const seats = flight.seats[class_] || 0;
            if (seats >= 9) {
                availability += class_ + '9 ';
            } else if (seats > 0) {
                availability += class_ + seats + ' ';
            } else if (seats === 0) {
                availability += class_ + 'L '; // Lista de espera
            } else {
                availability += class_ + 'X '; // Cancelado
            }
        }
        return availability.trim();
    }

    handleSS(command) {
        if (!this.pnr) {
            this.addOutput('error', 'ERROR: Debe consultar disponibilidad primero (comando AVL)');
            return;
        }

        const lineNum = parseInt(command.substring(2));
        if (isNaN(lineNum) || lineNum < 1) {
            this.addOutput('error', 'ERROR: Número de segmento inválido');
            return;
        }

        // Simular venta de segmento
        const flightData = Object.values(this.flights).flat()[lineNum - 1];
        
        if (!flightData) {
            this.addOutput('error', 'ERROR: Segmento no disponible');
            return;
        }

        this.segments.push({
            airline: flightData.airline,
            flight: flightData.flight,
            origin: flightData.origin,
            destination: flightData.destination,
            date: flightData.date,
            class: 'Y',
            status: 'HK'
        });

        this.addOutput('response', `
 ┌─ CONFIRMACIÓN DE VENTA HK ─────────────────────────┐
 │                                                     │
 │ VUELO:      ${this.airlines[flightData.airline]} ${flightData.airline}${flightData.flight.padEnd(5)}
 │ RUTA:       ${flightData.origin} → ${flightData.destination}
 │ FECHA:      ${flightData.date}
 │ CLASE:      ECONOMY (Y)
 │ STATUS:     HK ✓ CONFIRMADO
 │                                                     │
 │ SEGMENTO EN PNR: ${this.segments.length}
 │                                                     │
 └─────────────────────────────────────────────────────┘
        `);
    }

    handleNM(command) {
        if (!this.pnr) {
            this.addOutput('error', 'ERROR: Debe consultar disponibilidad primero (comando AVL)');
            return;
        }

        /**
         * Parsear diferentes formatos de nominación con soporte mejorado para menores
         * Formatos soportados:
         * - NM1FISCHER/VALERIA - Adulto simple
         * - NM2PEREZ/JOSE/MARIA - Dos adultos mismo apellido
         * - NM1PEREZ/JUAN(CHD/12MAR06) - Adulto con menor especificando edad
         * - NM1PEREZ/JUAN(INF/ANA) - Adulto con infante sin edad
         * - NM1PEREZ/MARIA(CHD/08DEC19) - Menor acompañado especificando edad
         */
        
        // Regex mejorada para soportar CHD/INF con fechas de nacimiento
        const singlePax = /^NM1([A-Z]+)\/([A-Z\s]+)(?:\(([A-Z]+)\/([^)]*)\))?(.*)$/;
        const twoPax = /^NM2([A-Z]+)\/([A-Z\s]+)\/([A-Z\s]+)(.*)$/;

        let match = command.match(singlePax);
        if (match) {
            const lastName = match[1];
            const firstName = match[2].trim();
            const typeIndicator = match[3]; // CHD, INF, etc
            const ageData = match[4]; // Edad o nombre del infante
            const extra = match[5];

            let passengerType = 'ADT'; // Default: Adult
            let ageInfo = null;
            let infantName = null;

            // Procesar indicador de tipo de pasajero
            if (typeIndicator) {
                if (typeIndicator === 'CHD') {
                    passengerType = 'CHD'; // Child
                    ageInfo = this.parseAgeData(ageData);
                } else if (typeIndicator === 'INF') {
                    passengerType = 'INF'; // Infant
                    infantName = ageData.trim();
                }
            }

            this.passengers.push({
                lastName,
                firstName,
                type: passengerType,
                age: ageInfo,
                infantName
            });

            // Formatear salida con información de edad si existe
            let outputText = `
 PASAJERO NOMINADO
 
 LÍNEA: ${this.passengers.length}
 NOMBRE: ${lastName}/${firstName}
 TIPO: ${passengerType}`;
            
            if (ageInfo) {
                outputText += `\n FECHA NAC: ${ageInfo}`;
            }
            if (infantName) {
                outputText += `\n INFANTE: ${infantName}`;
            }
            
            outputText += `\n 
 TOTAL PASAJEROS: ${this.passengers.length}
            `;

            this.addOutput('response', outputText);
            return;
        }

        match = command.match(twoPax);
        if (match) {
            const lastName = match[1];
            const firstName1 = match[2].trim();
            const firstName2 = match[3].trim();
            const extra = match[4];

            let type1 = 'ADT';
            let type2 = 'ADT';
            let age2Info = null;

            // Detectar si el segundo pasajero es menor
            if (extra.includes('CHD')) {
                type2 = 'CHD';
                const ageMatch = extra.match(/CHD\/([^)]*)/);
                if (ageMatch) {
                    age2Info = this.parseAgeData(ageMatch[1]);
                }
            }

            this.passengers.push(
                { lastName, firstName: firstName1, type: type1 },
                { lastName, firstName: firstName2, type: type2, age: age2Info }
            );

            let outputText = `
 PASAJEROS NOMINADOS
 
 LÍNEA: 1
 NOMBRE: ${lastName}/${firstName1}
 TIPO: ${type1}
 
 LÍNEA: 2
 NOMBRE: ${lastName}/${firstName2}
 TIPO: ${type2}`;
            
            if (age2Info) {
                outputText += `\n FECHA NAC: ${age2Info}`;
            }
            
            outputText += `\n 
 TOTAL PASAJEROS: ${this.passengers.length}
            `;

            this.addOutput('response', outputText);
            return;
        }

        this.addOutput('error', 'ERROR: Formato de nominación incorrecto');
        this.addOutput('error', 'Ejemplos válidos:');
        this.addOutput('error', '  NM1FISCHER/VALERIA              - Adulto simple');
        this.addOutput('error', '  NM2PEREZ/JOSE/MARIA             - Dos adultos');
        this.addOutput('error', '  NM1PEREZ/JUAN(CHD/12MAR06)      - Adulto con menor (edad)');
        this.addOutput('error', '  NM1PEREZ/JUAN(INF/ANA)          - Adulto con infante');
        this.addOutput('error', '  NM1PEREZ/MARIA(CHD/08DEC19)     - Menor acompañado');
    }

    parseAgeData(dateStr) {
        /**
         * Parsea datos de fecha de nacimiento
         * Formatos reconocidos:
         * - 12MAR06 (día-mes-año de 2 dígitos)
         * - 12/03/06
         * - 12-03-06
         */
        if (!dateStr) return null;
        
        // Limpiar espacios
        dateStr = dateStr.trim();
        
        // Validar formato esperado
        const dateRegex = /^(\d{1,2})([A-Z]{3})(\d{2})$/;
        const match = dateStr.match(dateRegex);
        
        if (match) {
            return dateStr; // Retornar en formato Amadeus
        }
        
        return dateStr; // Retornar como está si no coincide
    }

    handleTK(command) {
        if (!this.pnr) {
            this.addOutput('error', 'ERROR: Debe tener un PNR activo');
            return;
        }

        const dateMatch = command.match(/^TK(\d{2})([A-Z]{3})(\d{2})(?:@(\d{2}):(\d{2}))?$/);

        if (!dateMatch) {
            this.addOutput('error', 'ERROR: Formato de fecha incorrecto. Use: TK[día][mes][año]');
            this.addOutput('error', 'Ejemplo: TK20OCT26 (20 de octubre de 2026)');
            return;
        }

        const day = dateMatch[1];
        const month = dateMatch[2];
        const year = dateMatch[3];
        const hour = dateMatch[4] || '20';
        const minute = dateMatch[5] || '00';

        this.timeLimit = `${day}${month}${year}@${hour}:${minute}`;

        this.addOutput('response', `
 TIME LIMIT ESTABLECIDO
 
 VENCIMIENTO: ${day} de ${this.getMonthName(month)} de 20${year}
 HORA: ${hour}:${minute}
 
 La reserva deberá ser pagada antes de esta fecha y hora.
        `);
    }

    handleRF(command) {
        if (!this.pnr) {
            this.addOutput('error', 'ERROR: No hay PNR activo para firmar');
            return;
        }

        if (this.segments.length === 0 || this.passengers.length === 0) {
            this.addOutput('error', 'ERROR: Debe tener segmentos y pasajeros antes de firmar');
            return;
        }

        this.signed = true;
        const signature = command.substring(3).trim() || 'AGENCIA';

        this.addOutput('response', `
 RESERVA FIRMADA
 
 FIRMA: ${signature}
 FECHA/HORA: ${new Date().toLocaleDateString('es-AR')} ${new Date().toLocaleTimeString('es-AR')}
 
 La reserva está lista para ser cerrada.
 Escriba: ET (para cerrar) ó ER (para cerrar y desplegar)
        `);
    }

    handleET() {
        if (!this.pnr) {
            this.addOutput('error', 'ERROR: No hay PNR activo');
            return;
        }

        if (!this.signed) {
            this.addOutput('error', 'ERROR: Debe firmar la reserva antes de cerrar (comando RF)');
            return;
        }

        const reservaCode = this.pnr;

        this.addOutput('response', `
 RESERVA CERRADA CON ÉXITO
 
 CÓDIGO DE RESERVA: ${reservaCode}
 
 Guarde este código para referencias futuras.
        `);

        this.resetPNR();
    }

    handleER() {
        if (!this.pnr) {
            this.addOutput('error', 'ERROR: No hay PNR activo');
            return;
        }

        if (!this.signed) {
            this.addOutput('error', 'ERROR: Debe firmar la reserva antes de cerrar (comando RF)');
            return;
        }

        this.displayPNR();
        this.resetPNR();
    }

    displayPNR() {
        this.addOutput('response', `
╔═══════════════════════════════════════════════════════════╗
║                   CONFIRMACIÓN DE PNR                     ║
╚═══════════════════════════════════════════════════════════╝

CÓDIGO: ${this.pnr}
FECHA/HORA: ${new Date().toLocaleDateString('es-AR')} ${new Date().toLocaleTimeString('es-AR')}

PASAJEROS:
${ this.passengers.map((p, i) => `  ${i + 1}. ${p.lastName}/${p.firstName} (${p.type})`).join('\n')}

SEGMENTOS:
${this.segments.map((s, i) => `  ${i + 1}. ${this.airlines[s.airline]} ${s.airline}${s.flight} ${this.airports[s.origin]}-${this.airports[s.destination]} ${s.date} (${s.status})`).join('\n')}

${ this.timeLimit ? `TIME LIMIT: ${this.timeLimit}` : 'TIME LIMIT: No definido'}

ESTADO: CERRADA

╔═══════════════════════════════════════════════════════════╗
║         Muchas gracias por utilizar AMADEUS              ║
╚═══════════════════════════════════════════════════════════╝
        `);
    }

    handleIG() {
        this.addOutput('response', `
 CAMBIOS IGNORADOS
 
 Se han descartado todos los cambios no confirmados.
        `);
    }

    handleDAC(command) {
        // Decodificar ciudad/aeropuerto
        const code = command.substring(3).toUpperCase();

        if (this.airports[code]) {
            this.addOutput('response', `
 DECODIFICACIÓN DE AEROPUERTO
 
 CÓDIGO: ${code}
 CIUDAD: ${this.airports[code]}
            `);
        } else {
            this.addOutput('error', `ERROR: Código de aeropuerto desconocido: ${code}`);
        }
    }

    handleDNA(command) {
        // Decodificar aerolínea
        const code = command.substring(3).toUpperCase();

        if (this.airlines[code]) {
            this.addOutput('response', `
 DECODIFICACIÓN DE AEROLÍNEA
 
 CÓDIGO: ${code}
 NOMBRE: ${this.airlines[code]}
            `);
        } else {
            this.addOutput('error', `ERROR: Código de aerolínea desconocido: ${code}`);
        }
    }

    getMonthName(monthCode) {
        const months = {
            'JAN': 'enero', 'FEB': 'febrero', 'MAR': 'marzo', 'APR': 'abril',
            'MAY': 'mayo', 'JUN': 'junio', 'JUL': 'julio', 'AUG': 'agosto',
            'SEP': 'septiembre', 'OCT': 'octubre', 'NOV': 'noviembre', 'DEC': 'diciembre'
        };
        return months[monthCode] || monthCode;
    }

    addHours(time, duration) {
        const [h, m] = time.split(':').map(Number);
        const [dh, dm] = duration.split(':').map(Number);
        let nh = h + dh;
        let nm = m + dm;
        if (nm >= 60) {
            nh += 1;
            nm -= 60;
        }
        if (nh >= 24) nh -= 24;
        return `${String(nh).padStart(2, '0')}:${String(nm).padStart(2, '0')}`;
    }

    generatePNRCode() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = '';
        for (let i = 0; i < 6; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code;
    }

    resetPNR() {
        this.pnr = null;
        this.passengers = [];
        this.segments = [];
        this.timeLimit = null;
        this.signed = false;
    }

    updatePNRStatus() {
        this.pnrStatus.innerHTML = `
            <p>PNR: ${this.pnr || 'No iniciado'}</p>
            <p>Pasajeros: ${this.passengers.length}</p>
            <p>Segmentos: ${this.segments.length}</p>
            <p>Firmado: ${this.signed ? 'Sí' : 'No'}</p>
        `;
    }
}

// Inicializar simulador cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new AmadeusSimulator();
});
