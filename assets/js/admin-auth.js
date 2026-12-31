/* =============================================
   IDDP Pan de Vida — Autenticación del panel
   Cambia PASS por la clave que desees.
   ============================================= */

(function () {
  const PASS     = 'pandavida2026'; // <-- CAMBIA ESTA CLAVE
  const gate     = document.getElementById('adminGate');
  const passInput= document.getElementById('adminPass');
  const btn      = document.getElementById('gateBtn');
  const err      = document.getElementById('gateError');

  if (!gate || !btn || !passInput) return;

  // Si ya se autenticó en esta sesión de navegador, saltar la pantalla
  if (sessionStorage.getItem('pdv_admin_ok') === '1') {
    gate.classList.add('hidden');
    return;
  }

  function tryPass() {
    if ((passInput.value || '').trim() === PASS) {
      sessionStorage.setItem('pdv_admin_ok', '1');
      gate.classList.add('hidden');
      err.classList.add('hidden');
    } else {
      err.classList.remove('hidden');
      passInput.focus();
    }
  }

  btn.addEventListener('click', tryPass);
  passInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); tryPass(); } });

  // Botón ojo: mostrar / ocultar contraseña
  const toggle    = document.getElementById('togglePass');
  const eyeOpen   = document.getElementById('eyeOpen');
  const eyeClosed = document.getElementById('eyeClosed');

  if (toggle) {
    toggle.addEventListener('click', () => {
      const showing    = passInput.type === 'text';
      passInput.type   = showing ? 'password' : 'text';
      eyeOpen.classList.toggle('hidden', !showing);
      eyeClosed.classList.toggle('hidden', showing);
      toggle.setAttribute('aria-pressed', String(!showing));
      toggle.setAttribute('aria-label', showing ? 'Mostrar contraseña' : 'Ocultar contraseña');
      passInput.focus();
    });
  }
})();
