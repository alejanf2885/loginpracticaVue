<template>
  <div class="p-6  min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h1 class="text-3xl font-bold text-gray-800 mb-6">Subordinados</h1>

    <div v-if="subordinados.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="empleado in subordinados" 
        :key="empleado.idEmpleado"
        class="bg-white p-4 rounded-lg shadow hover:shadow-lg transition-shadow"
      >
        <p><span class="font-semibold text-gray-700">ID Empleado:</span> {{ empleado.idEmpleado }}</p>
        <p><span class="font-semibold text-gray-700">Apellido:</span> {{ empleado.apellido }}</p>
        <p><span class="font-semibold text-gray-700">Oficio:</span> {{ empleado.oficio }}</p>
        <p><span class="font-semibold text-gray-700">Salario:</span> ${{ empleado.salario }}</p>
        <p><span class="font-semibold text-gray-700">Director:</span> {{ empleado.director }}</p>
      </div>
    </div>

    <div v-else class="text-gray-500 text-center mt-10">
      No hay subordinados para mostrar.
    </div>
  </div>
</template>

<script>
import EmpleadoService from "@/services/EmpleadoService";

const empleadoService = new EmpleadoService();

export default {
  name: "SubordinadosComponent",
  data() {
    return {
      subordinados: [],
    };
  },
  methods: {
    loadSubordinados() {
      empleadoService
        .loadSubordinados()
        .then((response) => {
          this.subordinados = response;
        })
        .catch((error) => {
          console.error("Error al cargar los subordinados:", error);
          this.$router.push("/login");
        });
    }
  },
  mounted() {
    this.loadSubordinados();
  },
};
</script>
