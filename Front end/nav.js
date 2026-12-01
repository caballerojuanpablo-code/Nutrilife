classList.add('js')
d(function () {
  var paginas = [
    ['index.html', 'Inicio'],
    ['productos.html', 'Productos'],
    ['ingredientes.html', 'Ingredientes'],
    ['origen.html', 'Origen'],
    ['ciencia.html', 'Ciencia'],
    ['suscripcion.html', 'Suscripción'],
    ['contacto.html', 'Contacto']
  ];
  var actual = location.pathname.split('/').pop() || 'index.html';

  var items = paginas.map(function (p) {
    var cur = p[0] === actual ? ' aria-current="page"' : '';
    return '<li><a href="' + p[0] + '"' + cur + '>' + p[1] + '</a></li>';
  }).join('');

  document.getElementById('header').innerHTML =
    '<div class="wrap"><nav aria-label="Principal">' +
    '<a class="logo" href="index.html" aria-label="Nutrilife"><img src="Imagenes/logo-nutrilife.png" alt="Nutrilife" width="57" height="54"></a>' +
    '<ul>' + items + '</ul>' +
    '<a class="btn" href="suscripcion.html">Suscribirme</a></nav></div>';

  document.getElementById('footer').innerHTML =
    '<div class="wrap">' +
    '<a class="logo" href="index.html" aria-label="Volver al inicio"><img src="Imagenes/logo-nutrilife.png" alt="Nutrilife" width="48" height="46"></a>' +
    '<span>© 2026 Nutrilife · Colombia</span>' +
    '<span>Registro sanitario INVIMA: pendiente</span></div>';
})();