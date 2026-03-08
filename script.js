/* ===========================================
   Lógica del Login - DSOW 2026
   Archivo: script.js
   Descripción: Validación de formulario y manejo de mensajes
   =========================================== */

// Esperamos a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // Referencias a los elementos del DOM
    const loginForm = document.getElementById('login-form');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const messageContainer = document.getElementById('message-container');
    
    /**
     * Muestra un mensaje en el contenedor de mensajes
     * @param {string} text - Texto del mensaje a mostrar
     * @param {string} type - Tipo de mensaje: 'error' o 'success'
     */
    function showMessage(text, type) {
        // Limpiamos clases anteriores
        messageContainer.className = 'message-container';
        
        // Agregamos la clase según el tipo
        if (type === 'error') {
            messageContainer.classList.add('message-error');
        } else if (type === 'success') {
            messageContainer.classList.add('message-success');
        }
        
        // Mostramos el mensaje
        messageContainer.textContent = text;
    }
    
    /**
     * Limpia el mensaje del contenedor
     */
    function clearMessage() {
        messageContainer.className = 'message-container';
        messageContainer.textContent = '';
    }
    
    /**
     * Elimina la clase de error de un input específico
     * @param {HTMLElement} input - Elemento input a limpiar
     */
    function clearInputError(input) {
        input.classList.remove('input-error');
    }
    
    /**
     * Agrega la clase de error a un input específico
     * @param {HTMLElement} input - Elemento input a marcar con error
     */
    function addInputError(input) {
        input.classList.add('input-error');
    }
    
    /**
     * Valida que un campo no esté vacío
     * @param {string} value - Valor a validar
     * @returns {boolean} - true si tiene contenido, false si está vacío
     */
    function isNotEmpty(value) {
        return value.trim() !== '';
    }
    
    /**
     * Valida el formulario completo
     * @returns {boolean} - true si es válido, false si hay errores
     */
    function validateForm() {
        let isValid = true;
        const errors = [];
        
        // Limpiar errores anteriores de los inputs
        clearInputError(usernameInput);
        clearInputError(passwordInput);
        
        // Validar campo de usuario
        if (!isNotEmpty(usernameInput.value)) {
            addInputError(usernameInput);
            errors.push('usuario');
            isValid = false;
        }
        
        // Validar campo de contraseña
        if (!isNotEmpty(passwordInput.value)) {
            addInputError(passwordInput);
            errors.push('contraseña');
            isValid = false;
        }
        
        // Mostrar mensaje de error si hay campos vacíos
        if (!isValid) {
            if (errors.length === 2) {
                showMessage('Por favor, completa todos los campos.', 'error');
            } else {
                showMessage(`Por favor, ingresa tu ${errors[0]}.`, 'error');
            }
        }
        
        return isValid;
    }
    
    // =========================================
    // Event Listeners
    // =========================================
    
    // Evento de envío del formulario
    loginForm.addEventListener('submit', function(event) {
        // Prevenimos el envío por defecto
        event.preventDefault();
        
        // Limpiamos mensajes previos
        clearMessage();
        
        // Validamos el formulario
        if (validateForm()) {
            // Si la validación es exitosa, mostramos mensaje de éxito
            showMessage('¡Inicio de sesión exitoso! Bienvenido.', 'success');
            
            // En un caso real, aquí enviarías los datos al servidor
            console.log('Formulario válido - Usuario:', usernameInput.value);
            
            // Opcional: Limpiar el formulario después de un login exitoso
            // loginForm.reset();
        }
    });
    
    // Limpiar error individual cuando el usuario comienza a escribir
    usernameInput.addEventListener('input', function() {
        clearInputError(usernameInput);
        // Si ambos campos tienen contenido, limpiamos el mensaje
        if (isNotEmpty(usernameInput.value) && isNotEmpty(passwordInput.value)) {
            clearMessage();
        }
    });
    
    passwordInput.addEventListener('input', function() {
        clearInputError(passwordInput);
        // Si ambos campos tienen contenido, limpiamos el mensaje
        if (isNotEmpty(usernameInput.value) && isNotEmpty(passwordInput.value)) {
            clearMessage();
        }
    });
    
    // Limpiar errores al hacer focus en un campo
    usernameInput.addEventListener('focus', function() {
        clearInputError(usernameInput);
    });
    
    passwordInput.addEventListener('focus', function() {
        clearInputError(passwordInput);
    });
    
});
