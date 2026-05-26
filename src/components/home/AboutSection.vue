<template>
  <div class="container-fluid" id="about">
    <div class="row about-section">
      <div class="col-lg-4 about-card">
        <h3 class="font-weight-light">¿Quiénes somos?</h3>
        <span class="line mb-5"></span>
        <h5 class="mb-3">Joyería de autor con sede en Colombia</h5>
        <p class="mt-20">
          En Jyerias transformamos metales preciosos y gemas en piezas únicas que cuentan
          historias. Cada diseño fusiona tradición artesanal con estética contemporánea.
        </p>
        <router-link to="/nosotros" class="btn btn-outline-danger">
          <i class="ti-download" style="margin-right: 0.5rem"></i>
          Conoce nuestra historia
        </router-link>
      </div>

      <div class="col-lg-4 about-card">
        <h3 class="font-weight-light">Información</h3>
        <span class="line mb-5"></span>
        <ul class="mt40 info list-unstyled" style="list-style: none">
          <li><span>Horario</span> : Lun – Sáb 10:00 – 19:00</li>
          <li><span>Email</span> : contacto@jyerias.com</li>
          <li><span>Teléfono</span> : +57 (300) 123-4567</li>
          <li><span>WhatsApp</span> : Jyerias_Oficial</li>
          <li><span>Ubicación</span> : Calle de la Joya #45, Bogotá</li>
        </ul>
        <ul class="social-icons social-icons--dark pt-3">
          <li class="social-item">
            <a class="social-link" href="#"><i class="ti-facebook"></i></a>
          </li>
          <li class="social-item">
            <a class="social-link" href="#"><i class="ti-instagram"></i></a>
          </li>
          <li class="social-item">
            <a class="social-link" href="#"><i class="ti-pinterest"></i></a>
          </li>
        </ul>
      </div>

      <div class="col-lg-4 about-card">
        <h3 class="font-weight-light">Nuestra maestría</h3>
        <span class="line mb-5"></span>

        <div class="expertise-row">
          <div class="icon-col"><i class="ti-diamond"></i></div>
          <div>
            <h6>Diseño de joyas</h6>
            <p class="subtitle">Piezas personalizadas desde el boceto hasta la entrega.</p>
            <hr />
          </div>
        </div>
        <div class="expertise-row">
          <div class="icon-col"><i class="ti-crown"></i></div>
          <div>
            <h6>Oro y plata 925</h6>
            <p class="subtitle">Materiales certificados con acabados de alta joyería.</p>
            <hr />
          </div>
        </div>
        <div class="expertise-row">
          <div class="icon-col"><i class="ti-gift"></i></div>
          <div>
            <h6>Asesoría exclusiva</h6>
            <p class="subtitle">Acompañamiento para compromisos y ocasiones especiales.</p>
            <hr />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
