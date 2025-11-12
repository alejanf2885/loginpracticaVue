<template>
  <header class="bg-white shadow-md">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <h1 class="text-2xl font-bold text-gray-900">Empleados</h1>
        <nav class="flex space-x-6">
          <router-link
            to="/"
            class="text-gray-700 px-3 py-2 rounded-md text-lg font-medium transition-colors duration-300"
            active-class="bg-gray-800 text-white"
          >
            Home
          </router-link>
          <router-link
            to="/perfil"
            class="text-gray-700 px-3 py-2 rounded-md text-lg font-medium transition-colors duration-300"
            active-class="bg-gray-800 text-white"
          >
            Perfil
          </router-link>
          <router-link
            to="/subordinados"
            class="text-gray-700 px-3 py-2 rounded-md text-lg font-medium transition-colors duration-300"
            active-class="bg-gray-800 text-white"
          >
            Subordinados
          </router-link>
        </nav>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: "MenuComponent",
};
</script>
<style lang="stylus" scoped>

</style>