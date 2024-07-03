<template>
  <div>
    <h1>locale Page</h1>
    <p>{{ locale }}</p>    
    <label for="locale-chooser">预览不同的语言环境</label>
    <select id="locale-chooser" v-model="locale">
      <option v-for="locale of locales" :key="locale" :value="locale">
        {{ locale }}
      </option>
    </select>
  </div>
</template>

<script setup>
const locales = useLocales()
const locale = useLocale()
</script>