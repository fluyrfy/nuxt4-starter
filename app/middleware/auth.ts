import { defineNuxtRouteMiddleware } from 'nuxt/app'
export default defineNuxtRouteMiddleware((to) => {
  let userCookie = ref({
    email: '',
    token: '',
    nickname: '',
  })
  let isLoggedIn = false

  userCookie = useCookie('user')
  if (
    userCookie.value !== null &&
    userCookie.value !== undefined &&
    userCookie.value.token !== null &&
    userCookie.value.token !== undefined &&
    userCookie.value.token !== ''
  ) {
    isLoggedIn = true
  } else {
    isLoggedIn = false
  }
  if (to.fullPath !== '/login' && to.fullPath !== '/loginT' && !isLoggedIn) {
    return navigateTo('/login')
  } else if (to.fullPath === '/login' && isLoggedIn) {
    return navigateTo('/')
  }
})
