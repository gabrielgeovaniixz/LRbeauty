/* ==========================================================================
   LILIANE RAMOS | BEAUTY CLINIC
   Form JavaScript - Máscara de Telefone, Validação, Segurança & Modal (Auditado)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initPhoneMask();
  initFormValidation();
});

/* --------------------------------------------------------------------------
   1. MÁSCARA DE TELEFONE EM TEMPO REAL: (XX) XXXXX-XXXX
   -------------------------------------------------------------------------- */
function initPhoneMask() {
  const phoneInput = document.getElementById('phone');
  if (!phoneInput) return;

  phoneInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');

    if (value.length > 11) value = value.slice(0, 11);

    if (value.length > 6) {
      value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
    } else if (value.length > 2) {
      value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
    } else if (value.length > 0) {
      value = `(${value}`;
    }

    e.target.value = value;
  });
}

/* --------------------------------------------------------------------------
   2. SANITIZAÇÃO DE ENTRADA CONTRA XSS & INJEÇÃO DE CÓDIGO
   -------------------------------------------------------------------------- */
function sanitizeInput(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/[&<>"'/]/g, (match) => {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#x27;',
      '/': '&#x2F;'
    };
    return map[match];
  }).trim();
}

/* --------------------------------------------------------------------------
   3. VALIDAÇÃO DE FORMULÁRIO E ENVIO WHATSAPP
   -------------------------------------------------------------------------- */
function initFormValidation() {
  const form = document.getElementById('appointment-form');
  const modal = document.getElementById('form-modal');
  const closeModalBtn = document.querySelector('.modal-close-btn');
  const whatsappRedirectBtn = document.getElementById('modal-whatsapp-btn');

  if (!form) return;

  const nameInput = document.getElementById('name');
  const phoneInput = document.getElementById('phone');
  const emailInput = document.getElementById('email');
  const serviceInput = document.getElementById('service');
  const messageInput = document.getElementById('message');

  function showFieldError(input, errorMsg) {
    input.classList.add('error');
    input.setAttribute('aria-invalid', 'true');
    const errorEl = input.nextElementSibling;
    if (errorEl && errorEl.classList.contains('error-message')) {
      errorEl.innerText = errorMsg;
      errorEl.style.display = 'block';
    }
  }

  function clearFieldError(input) {
    input.classList.remove('error');
    input.setAttribute('aria-invalid', 'false');
    const errorEl = input.nextElementSibling;
    if (errorEl && errorEl.classList.contains('error-message')) {
      errorEl.innerText = '';
      errorEl.style.display = 'none';
    }
  }

  // Limpar erros durante a digitação
  [nameInput, phoneInput, emailInput, serviceInput].forEach(input => {
    if (input) {
      input.addEventListener('input', () => clearFieldError(input));
      input.addEventListener('change', () => clearFieldError(input));
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Validar Nome
    const cleanName = sanitizeInput(nameInput.value);
    if (!cleanName || cleanName.length < 3) {
      showFieldError(nameInput, 'Por favor, informe seu nome completo (mínimo 3 caracteres).');
      isValid = false;
    } else {
      clearFieldError(nameInput);
    }

    // Validar Telefone (dígitos numéricos)
    const rawPhone = phoneInput.value.replace(/\D/g, '');
    if (rawPhone.length < 10) {
      showFieldError(phoneInput, 'Por favor, informe um telefone válido com DDD (ex: 11 99999-9999).');
      isValid = false;
    } else {
      clearFieldError(phoneInput);
    }

    // Validar E-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const cleanEmail = sanitizeInput(emailInput.value);
    if (!emailRegex.test(cleanEmail)) {
      showFieldError(emailInput, 'Por favor, informe um e-mail válido.');
      isValid = false;
    } else {
      clearFieldError(emailInput);
    }

    // Validar Serviço Selecionado
    if (!serviceInput.value) {
      showFieldError(serviceInput, 'Por favor, selecione o procedimento desejado.');
      isValid = false;
    } else {
      clearFieldError(serviceInput);
    }

    if (isValid) {
      const name = encodeURIComponent(cleanName);
      const service = encodeURIComponent(serviceInput.options[serviceInput.selectedIndex].text);
      const cleanMessage = sanitizeInput(messageInput ? messageInput.value : '');
      const userMsg = encodeURIComponent(cleanMessage || 'Desejo agendar uma avaliação.');

      const whatsappText = `Olá! Meu nome é *${name}* (%2B55${rawPhone}).%0A%0A*Procedimento de Interesse:* ${service}%0A*Mensagem:* ${userMsg}%0A%0AGostaria de verificar os horários disponíveis para atendimento.`;
      const whatsappUrl = `https://wa.me/5511999999999?text=${whatsappText}`;

      if (whatsappRedirectBtn) {
        whatsappRedirectBtn.onclick = () => {
          window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        };
      }

      if (modal) {
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (whatsappRedirectBtn) whatsappRedirectBtn.focus();
      } else {
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      }

      form.reset();
    }
  });

  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener('click', () => {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (nameInput) nameInput.focus();
    });
  }
}
