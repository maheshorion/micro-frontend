<template>
  <div>
    <h1>{{ title }}</h1>
    <!-- rest of component -->
  </div>
</template>

<script>
export default {
  name: "VueRemoteAppComponent",
  props: {
    title: {
      type: String,
      default: "Vue Remote App Component (Exposed)"
    }
  }
};
</script>
