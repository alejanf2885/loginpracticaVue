<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-blue-200">
    <div class="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md border border-gray-200">
      <h1 class="text-3xl font-extrabold text-center text-gray-800 mb-8">
        Iniciar Sesión
      </h1>
      <form class="space-y-6">
        <div>
          <label for="usuario" class="block text-gray-700 font-medium mb-2">Usuario:</label>
          <input
            v-model="userForm.userName"
            type="text"
            id="usuario"
            placeholder="Ingresa tu usuario"
            name="usuario"
            class="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
          />
        </div>
        <div>
          <label for="contraseña" class="block text-gray-700 font-medium mb-2">Contraseña:</label>
          <input
            v-model="userForm.password"
            type="password"
            id="contraseña"
            placeholder="********"
            name="contraseña"
            class="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
          />
        </div>
        <button
          @click.prevent="onSubmit"
          class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
        >
          Iniciar Sesión
        </button>
        <div v-if="errorMessage" class="text-red-500 text-sm mt-3 text-center font-medium">
          {{ errorMessage }}
        </div>
      </form>
      <p class="mt-6 text-center text-gray-500 text-sm">
        ¿No tienes cuenta?
        <a href="/register" class="text-blue-600 hover:underline font-medium">Regístrate</a>
      </p>
    </div>
  </div>
</template>

<script>
import LoginService from "@/services/LoginService";

const loginService = new LoginService();

export default {
  name: "LoginComponent",
  data() {
    return {
      userForm: {
        userName: "",
        password: "",
      },
      errorMessage: "",
    };
  },
  methods: {
    onSubmit() {
      loginService.onLogin(this.userForm)
        .then((response) => {
          localStorage.setItem("token", response);
          this.$router.push("/perfil");})
        .catch((error) => {
          this.errorMessage = "Error al iniciar sesión. Por favor, verifica tus credenciales.";
          console.error(error);
        });
    },
  },
};
</script>

<style>
input:focus {
  outline: none;
}
</style>
