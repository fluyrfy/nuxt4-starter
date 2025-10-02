export default defineNuxtPlugin(() => {
  const setVh = () => {
    const vh = window.innerHeight * 0.01
    document.documentElement.style.setProperty('--vh', `${vh}px`)
  }

  const setup = () => {
    onMounted(() => {
      setVh()
      window.addEventListener('resize', setVh)
    })

    onBeforeUnmount(() => {
      window.removeEventListener('resize', setVh)
    })

    setVh()

    return {}
  }

  return { setup }
})
