import Vue from 'vue'
import Router from 'vue-router'
Vue.use(Router)

export default new Router({
  mode: 'history',
  routes: [
    {
      path: '/create',
      name: 'create',
      component: () => import(/* webpackChunkName: "create" */ '@/components/Create.vue')
    },
    {
      path: '/update',
      name: 'update',
      component: () => import(/* webpackChunkName: "update" */ '@/components/Update.vue')
    },
    {
      path: '/list',
      name: 'list',
      component: () => import(/* webpackChunkName: "list" */ '@/components/List.vue')
    },
    {
      path: '/delete',
      name: 'delete',
      component: () => import(/* webpackChunkName: "delete" */ '@/components/Delete.vue')
    },
    {
      path: '/cadastro',
      name: 'cadastro',
      component: () => import(/* webpackChunkName: "cadastro" */ '@/components/Cadastro.vue')
    },
    {
      path: '/login',
      name: 'login',
      component: () => import(/* webpackChunkName: "login" */ '@/components/Login.vue')
    },
    {
      path: '/perfil',
      name: 'perfil',
      component: () => import(/* webpackChunkName: "profile" */ '@/components/Profile.vue')
    },
    {
      path: '/editarperfil',
      name: 'editarperfil',
      component: () => import(/* webpackChunkName: "editar-perfil" */ '@/components/EditarPerfil.vue')
    },
    {
      path: '/',
      redirect: '/login' // Rota padrão tela de login
    }
  ]
})
