(function(){
  const peso = document.getElementById('peso');
  const btn = document.getElementById('entrar');
  const form = document.getElementById('pesoForm');

  function update(){
    const val = peso.value.trim();
    btn.disabled = !(val !== '' && !isNaN(val));
  }

  peso.addEventListener('input', update);
  update();

  form.addEventListener('submit', function(e){
    e.preventDefault();
    const v = peso.value.trim();
    if(v === '' || isNaN(v)) return;
    // redirige a result.html con query param opcional
    location.href = 'result.html?peso=' + encodeURIComponent(v);
  });
})();