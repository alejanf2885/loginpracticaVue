<template>
    
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h1 class="text-3xl font-bold text-gray-800 mb-6 text-center">Perfil Personal</h1>
    <div v-if="empleado" class="bg-white shadow-md rounded-lg p-6 space-y-4">
      <p class="text-gray-700"><span class="font-semibold">ID Empleado:</span> {{ empleado.idEmpleado }}</p>
      <p class="text-gray-700"><span class="font-semibold">Apellido:</span> {{ empleado.apellido }}</p>
      <p class="text-gray-700"><span class="font-semibold">Oficio:</span> {{ empleado.oficio }}</p>
      <p class="text-gray-700"><span class="font-semibold">Salario:</span> ${{ empleado.salario }}</p>
      <p class="text-gray-700"><span class="font-semibold">Director:</span> {{ empleado.director }}</p>
    </div>
    <div v-else class="text-center text-gray-500 mt-6">
      Cargando perfil...
    </div>
  </div>
</template>

<script>
import EmpleadoService from "@/services/EmpleadoService";

const empleadoService = new EmpleadoService();

export default {
  name: "PerfilPersonalComponent",
  data() {
    return {
      empleado: null,
    };
  },
  methods: {
    loadPerfil() {
      empleadoService
        .loadPerfil()
        .then((response) => {
          this.empleado = response;
        })
        .catch((error) => {
          console.error("Error al cargar el perfil:", error);
          this.$router.push("/login");
        });
    },
  },
  mounted() {
    this.loadPerfil();
  },
};
</script>

<style></style>
