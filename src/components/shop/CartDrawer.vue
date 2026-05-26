<script setup>
import { useCart } from '../../composables/useCart'
import { formatPrice } from '../../utils/formatPrice'

const {
  items,
  isOpen,
  count,
  subtotal,
  isEmpty,
  closeCart,
  removeFromCart,
  updateQuantity,
  clearCart,
} = useCart()
</script>

<template>
  <Teleport to="body">
    <Transition name="cart-backdrop">
      <div
        v-if="isOpen"
        class="cart-backdrop"
        aria-hidden="true"
        @click="closeCart"
      />
    </Transition>

    <Transition name="cart-panel">
      <aside
        v-if="isOpen"
        class="cart-drawer"
        role="dialog"
        aria-labelledby="cart-title"
        aria-modal="true"
      >
        <header class="cart-drawer__header">
          <h2 id="cart-title">
            Carrito
            <span v-if="count" class="cart-drawer__badge">{{ count }}</span>
          </h2>
          <button type="button" class="cart-drawer__close" aria-label="Cerrar" @click="closeCart">
            <i class="ti-close"></i>
          </button>
        </header>

        <div v-if="isEmpty" class="cart-drawer__empty">
          <i class="ti-shopping-cart-full"></i>
          <p>Tu carrito está vacío</p>
          <button type="button" class="btn btn-primary btn-rounded" @click="closeCart">
            Seguir comprando
          </button>
        </div>

        <ul v-else class="cart-drawer__list">
          <li v-for="line in items" :key="line.id" class="cart-line">
            <img :src="line.image" :alt="line.name" class="cart-line__img" />
            <div class="cart-line__body">
              <h3>{{ line.name }}</h3>
              <p class="cart-line__material">{{ line.material }}</p>
              <p class="cart-line__price">{{ formatPrice(line.price) }}</p>
              <div class="cart-line__qty">
                <button
                  type="button"
                  aria-label="Reducir cantidad"
                  @click="updateQuantity(line.id, line.quantity - 1)"
                >
                  −
                </button>
                <span>{{ line.quantity }}</span>
                <button
                  type="button"
                  aria-label="Aumentar cantidad"
                  @click="updateQuantity(line.id, line.quantity + 1)"
                >
                  +
                </button>
              </div>
            </div>
            <button
              type="button"
              class="cart-line__remove"
              aria-label="Eliminar"
              @click="removeFromCart(line.id)"
            >
              <i class="ti-trash"></i>
            </button>
          </li>
        </ul>

        <footer v-if="!isEmpty" class="cart-drawer__footer">
          <div class="cart-drawer__subtotal">
            <span>Subtotal</span>
            <strong>{{ formatPrice(subtotal) }}</strong>
          </div>
          <p class="cart-drawer__note">Envío e impuestos calculados al finalizar.</p>
          <button type="button" class="btn btn-primary btn-rounded cart-drawer__checkout">
            Finalizar compra
          </button>
          <button type="button" class="cart-drawer__clear" @click="clearCart">
            Vaciar carrito
          </button>
        </footer>
      </aside>
    </Transition>
  </Teleport>
</template>
