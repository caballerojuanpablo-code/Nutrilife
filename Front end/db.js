async function enviarContacto(datos) {
  try {
    var r = await fetch('/api/contacto', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });
    return r.ok;
  } catch (e) {
    return false;
  }
}