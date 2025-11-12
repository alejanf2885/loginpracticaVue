<template>
  <menu-component v-if="showMenu" />
  <router-view />
</template>

<script>
import { computed } from "vue";
import { useRoute } from "vue-router";
import MenuComponent from './components/MenuComponent.vue';

export default {
  components: { MenuComponent },
  name: "App",
  setup() {
    const route = useRoute();
    const showMenu = computed(() => route.meta.showMenu);
    return { showMenu };
  },
};
</script>

<style></style>
