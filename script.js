// ===================================
// NAVBAR SCROLL EFFECT
// ===================================
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===================================
// SMOOTH SCROLLING
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===================================
// CHATBOT FUNCTIONALITY
// ===================================

// Toggle chatbot visibility
function toggleChatbot() {
    const chatbot = document.getElementById('chatbot');
    chatbot.classList.toggle('active');
}

// Send message from input
function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (message) {
        addMessage(message, 'user');
        input.value = '';
        
        setTimeout(() => {
            const response = getBotResponse(message);
            addMessage(response, 'bot');
        }, 600);
    }
}

// Send quick reply message
function sendQuickMessage(msg) {
    addMessage(msg, 'user');
    setTimeout(() => {
        const response = getBotResponse(msg);
        addMessage(response, 'bot');
    }, 600);
}

// Add message to chat
function addMessage(text, sender) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = text;
    
    messageDiv.appendChild(contentDiv);
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Get bot response based on user message
function getBotResponse(message) {
    const msg = message.toLowerCase();
    
    // Servicios generales
    if (msg.includes('servicio') || msg === 'servicios') {
        return 'Ofrecemos tres servicios principales: 1) Fachadas Flotantes 2) Fachadas en Alucobond 3) Fachadas en Vidrio, Aluminio y Acero. ¿Sobre cuál te gustaría más información?';
    }
    
    // Fachadas Flotantes
    else if (msg.includes('flotante') || msg.includes('fachada flotante')) {
        return 'Las Fachadas Flotantes son sistemas arquitectónicos modernos que crean una separación entre la estructura y el revestimiento exterior. Ofrecen mejor aislamiento térmico y acústico. ¿Necesitas una cotización para tu proyecto?';
    }
    
    // Alucobond
    else if (msg.includes('alucobond') || msg.includes('aluminio compuesto')) {
        return 'El Alucobond es un panel de aluminio compuesto de alta calidad, ideal para fachadas modernas. Características: resistente a la intemperie, ligero, fácil mantenimiento, amplia gama de colores y acabados. ¿Quieres ver proyectos realizados con este material?';
    }
    
    // Vidrio y Aluminio
    else if (msg.includes('vidrio') || msg.includes('cristal')) {
        return 'Trabajamos con sistemas de fachadas en vidrio templado, laminado y de control solar. Combinados con perfiles de aluminio de alta resistencia. Ideales para edificios corporativos y modernos. ¿Te interesa conocer las opciones disponibles?';
    }
    
    // Acero
    else if (msg.includes('acero') || msg.includes('metal')) {
        return 'Ofrecemos soluciones en acero inoxidable y acero estructural para fachadas de alta resistencia. Perfectos para proyectos industriales y arquitectura contemporánea. ¿Deseas información técnica?';
    }
    
    // Cotizaciones
    else if (msg.includes('cotiza') || msg.includes('cotización') || msg.includes('presupuesto') || msg.includes('precio') || msg.includes('costo') || msg.includes('cuanto')) {
        return 'Para una cotización personalizada necesitamos: 1) Metros cuadrados del proyecto 2) Tipo de fachada deseada 3) Ubicación de la obra. Contáctanos al 313 326 6595 o por WhatsApp para agendar una visita técnica gratuita. ¿Tienes un proyecto en mente?';
    }
    
    // Proyectos
    else if (msg.includes('proyecto') || msg.includes('obra') || msg.includes('trabajo')) {
        return 'Hemos completado más de 500 proyectos incluyendo: edificios corporativos, centros comerciales, hoteles, clínicas, conjuntos residenciales y más. Puedes ver nuestra galería arriba. ¿Te gustaría conocer algún proyecto específico?';
    }
    
    // Garantía
    else if (msg.includes('garantía') || msg.includes('garantia')) {
        return 'Todos nuestros trabajos incluyen garantía de 5 años en instalación y respaldamos la garantía del fabricante en materiales (10-20 años según el producto). ¿Necesitas más detalles sobre nuestras garantías?';
    }
    
    // Tiempo de instalación
    else if (msg.includes('tiempo') || msg.includes('duración') || msg.includes('cuanto demora') || msg.includes('cuánto tarda')) {
        return 'El tiempo de instalación depende del tamaño del proyecto. En promedio: proyectos pequeños (1-2 semanas), proyectos medianos (3-6 semanas), proyectos grandes (2-4 meses). ¿Tienes un proyecto urgente?';
    }
    
    // Mantenimiento
    else if (msg.includes('mantenimiento') || msg.includes('limpieza') || msg.includes('cuidado')) {
        return 'Ofrecemos servicios de mantenimiento preventivo y correctivo para fachadas. Recomendamos limpieza profesional 2 veces al año. También realizamos inspecciones técnicas. ¿Necesitas mantenimiento para una fachada existente?';
    }
    
    // Materiales
    else if (msg.includes('material') || msg.includes('calidad')) {
        return 'Trabajamos únicamente con materiales de primera calidad: Alucobond (Mitsubishi/Reynobond), vidrios de Saint-Gobain/Guardian, perfiles de aluminio Alcan/Alcoa. Todos certificados. ¿Quieres información sobre algún material específico?';
    }
    
    // Ubicación
    else if (msg.includes('ubicación') || msg.includes('dirección') || msg.includes('donde') || msg.includes('oficina')) {
        return 'Nos encontramos en la Calle 62 I #74f-25 sur, Bogotá, Colombia. Atendemos proyectos en toda Colombia. ¿Necesitas que visitemos tu obra?';
    }
    
    // Horario
    else if (msg.includes('horario') || msg.includes('hora') || msg.includes('atienden') || msg.includes('abierto')) {
        return 'Nuestro horario de atención es: Lunes a Viernes: 8:00 AM - 6:00 PM, Sábados: 8:00 AM - 12:00 PM. También puedes escribirnos por WhatsApp 24/7 y te responderemos lo antes posible. ¿Quieres agendar una cita?';
    }
    
    // Experiencia
    else if (msg.includes('experiencia') || msg.includes('años') || msg.includes('trayectoria')) {
        return 'Contamos con más de 20 años de experiencia en el sector de la construcción. Hemos trabajado con constructoras reconocidas y desarrollado proyectos emblemáticos en Bogotá y otras ciudades. ¿Quieres ver nuestro portafolio?';
    }
    
    // Contacto
    else if (msg.includes('contacto') || msg.includes('teléfono') || msg.includes('llamar') || msg.includes('telefono') || msg.includes('numero')) {
        return 'Puedes contactarnos por: 📱 Teléfonos: 313 326 6595 / 322 313 2490 / 300 570 1181 | 📧 Email: rjosegiovanny@gmail.com | 💬 WhatsApp: Click en el botón verde flotante. ¿Prefieres que te contactemos nosotros?';
    }
    
    // Tipo de clientes
    else if (msg.includes('cliente') || msg.includes('trabajan con')) {
        return 'Trabajamos con: constructoras, arquitectos, empresas inmobiliarias, propietarios particulares, instituciones públicas y privadas. Adaptamos nuestros servicios a cada necesidad. ¿Eres constructor, arquitecto o propietario?';
    }
    
    // Financiamiento
    else if (msg.includes('financiamiento') || msg.includes('financiación') || msg.includes('pago') || msg.includes('cuotas')) {
        return 'Ofrecemos facilidades de pago: anticipo, avances de obra y saldo final. Para proyectos grandes podemos evaluar planes especiales. Contáctanos para discutir opciones de pago. ¿Necesitas información sobre formas de pago?';
    }
    
    // Certificaciones
    else if (msg.includes('certificación') || msg.includes('certificado') || msg.includes('norma')) {
        return 'Cumplimos con todas las normas colombianas de construcción (NSR-10). Nuestros materiales cuentan con certificaciones internacionales. Podemos proveer toda la documentación técnica necesaria. ¿Necesitas certificados específicos?';
    }
    
    // Colores y acabados
    else if (msg.includes('color') || msg.includes('acabado') || msg.includes('diseño')) {
        return 'Ofrecemos amplia variedad de colores y acabados: metálicos, mate, brillante, texturizados, imitación madera, imitación piedra. También trabajamos con diseños personalizados. ¿Tienes un color o estilo en mente?';
    }
    
    // Remodelación
    else if (msg.includes('remodelación') || msg.includes('remodelacion') || msg.includes('renovar') || msg.includes('cambiar fachada')) {
        return 'Realizamos remodelación completa de fachadas existentes. Incluye: diagnóstico técnico, diseño, demolición controlada e instalación nueva. Transformamos edificios antiguos en modernos. ¿Quieres renovar una fachada?';
    }
    
    // Inspección técnica
    else if (msg.includes('inspección') || msg.includes('inspeccion') || msg.includes('visita') || msg.includes('evaluar')) {
        return '¡Ofrecemos inspección técnica GRATUITA! Un ingeniero visitará tu proyecto para: tomar medidas, evaluar condiciones, recomendar soluciones y entregar cotización detallada. ¿Agendamos una visita?';
    }
    
    // Ventajas/beneficios
    else if (msg.includes('ventaja') || msg.includes('beneficio') || msg.includes('por qué') || msg.includes('por que')) {
        return 'Ventajas de trabajar con nosotros: ✅ 20+ años experiencia ✅ Materiales premium ✅ Garantía extendida ✅ Instalación profesional ✅ Cumplimiento de plazos ✅ Soporte post-venta ✅ Precios competitivos. ¿Quieres una propuesta?';
    }
    
    // Aislamiento
    else if (msg.includes('aislamiento') || msg.includes('térmico') || msg.includes('termico') || msg.includes('acústico') || msg.includes('acustico')) {
        return 'Nuestras fachadas ofrecen excelente aislamiento térmico y acústico. Reducen hasta 40% el ruido exterior y mejoran la eficiencia energética. Ideales para zonas urbanas ruidosas. ¿Es importante el aislamiento para tu proyecto?';
    }
    
    // Edificios altos
    else if (msg.includes('edificio alto') || msg.includes('torre') || msg.includes('pisos') || msg.includes('altura')) {
        return 'Tenemos experiencia en edificios de gran altura. Contamos con equipos especializados y personal certificado en trabajos en alturas. Cumplimos todas las normas de seguridad industrial. ¿Cuántos pisos tiene tu proyecto?';
    }
    
    // Emergencias
    else if (msg.includes('emergencia') || msg.includes('urgente') || msg.includes('rápido') || msg.includes('rapido')) {
        return 'Para emergencias (vidrios rotos, paneles desprendidos, filtraciones), contáctanos inmediatamente al 313 326 6595. Tenemos servicio de respuesta rápida. ¿Tienes una emergencia ahora?';
    }
    
    // Comparación con competencia
    else if (msg.includes('mejor') || msg.includes('diferencia') || msg.includes('competencia')) {
        return 'Nos diferenciamos por: experiencia comprobada (20+ años), uso de materiales premium, equipo técnico altamente capacitado, atención personalizada y compromiso con plazos. Nuestros clientes nos recomiendan. ¿Quieres referencias?';
    }
    
    // Permisos y trámites
    else if (msg.includes('permiso') || msg.includes('trámite') || msg.includes('tramite') || msg.includes('licencia')) {
        return 'Te asesoramos en permisos y trámites ante curaduría. Podemos gestionar la documentación técnica requerida. También coordinamos con ingenieros estructurales si es necesario. ¿Necesitas ayuda con permisos?';
    }
    
    // Seguridad
    else if (msg.includes('seguridad') || msg.includes('seguro') || msg.includes('riesgo')) {
        return 'Contamos con pólizas de responsabilidad civil y cumplimiento. Todo nuestro personal tiene ARL y capacitación en seguridad industrial. Seguimos protocolos estrictos de seguridad. Tu proyecto está protegido. ¿Necesitas ver nuestras certificaciones?';
    }
    
    // Gracias
    else if (msg.includes('gracias') || msg.includes('gracia')) {
        return '¡De nada! Estamos para servirte. Si tienes más preguntas, no dudes en escribirnos. También puedes llamarnos o escribirnos por WhatsApp. 😊';
    }
    
    // Saludos
    else if (msg.includes('hola') || msg.includes('buenos') || msg.includes('buenas') || msg.includes('hey') || msg.includes('hi')) {
        return '¡Hola! 👋 Bienvenido a Aluminio Compuesto Ruiz. ¿En qué puedo ayudarte hoy? Puedo darte información sobre servicios, cotizaciones, proyectos, garantías y más.';
    }
    
    // Email
    else if (msg.includes('email') || msg.includes('correo')) {
        return 'Puedes escribirnos a: rjosegiovanny@gmail.com. Te responderemos en menos de 24 horas. También puedes contactarnos por WhatsApp para respuesta inmediata. ¿Prefieres que te enviemos información por email?';
    }
    
    // NIT
    else if (msg.includes('nit') || msg.includes('rut') || msg.includes('factura')) {
        return 'Nuestro NIT es: 901210626-1. Somos empresa legalmente constituida. Emitimos factura electrónica. ¿Necesitas una cotización formal?';
    }
    
    // Default
    else {
        return 'Entiendo tu consulta. Para información más detallada, te invito a: 📞 Llamarnos al 313 326 6595 | 💬 Escribirnos por WhatsApp | 📧 Enviarnos un email. ¿Hay algo específico sobre nuestros servicios que quieras saber?';
    }
}

// Handle Enter key press in chat input
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// ===================================
// SCROLL ANIMATIONS
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animation
document.querySelectorAll('.service-card, .gallery-item, .stat-box').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// ===================================
// GALLERY FILTERS
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get filter value
            const filterValue = this.getAttribute('data-filter');
            
            // Filter gallery items
            let visibleCount = 0;
            galleryItems.forEach(item => {
                const categories = item.getAttribute('data-category');
                
                if (filterValue === 'all') {
                    item.classList.remove('hide');
                    item.style.animation = 'fadeIn 0.5s ease';
                    visibleCount++;
                } else if (categories.includes(filterValue)) {
                    item.classList.remove('hide');
                    item.style.animation = 'fadeIn 0.5s ease';
                    visibleCount++;
                } else {
                    item.classList.add('hide');
                }
            });
            
            // Update count
            document.getElementById('showing-count').textContent = visibleCount;
        });
    });
    
    // Initial count
    const totalItems = galleryItems.length;
    document.getElementById('total-count').textContent = totalItems;
    document.getElementById('showing-count').textContent = totalItems;
});

// CSS Animation for fade in
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: scale(0.9);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', function() {
    const videoFilters = document.querySelectorAll('.filter-video-btn');
    const videoItems = document.querySelectorAll('.video-item');

    videoFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            // Remover clase active de todos los botones de video
            videoFilters.forEach(btn => btn.classList.remove('active'));
            // Añadir active al seleccionado
            this.classList.add('active');

            const selectedFilter = this.getAttribute('data-vfilter');

            videoItems.forEach(item => {
                const category = item.getAttribute('data-vcategory');
                
                if (selectedFilter === 'all' || category === selectedFilter) {
                    item.style.display = 'block';
                    // Pequeño delay para la animación de entrada
                    setTimeout(() => { item.style.opacity = '1'; }, 10);
                } else {
                    item.style.opacity = '0';
                    setTimeout(() => { item.style.display = 'none'; }, 300);
                }
            });
        });
    });
});