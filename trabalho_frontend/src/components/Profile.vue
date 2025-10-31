
<template>
  <div id="perfil-container">
    <div id="container">
      <h1>Perfil do Usuário</h1>

      <div class="perfil-info">
        <p><strong>Usuário:</strong> {{ usuario.username }}</p>
        <p><strong>Email:</strong> {{ usuario.email }}</p>
      </div>

      <button @click="irParaEdicao" class="btn btn-primary">Editar Perfil</button>

      <div class="voltar">
        <router-link :to="{ name: 'list' }">← Voltar para a lista</router-link>
      </div>
    </div>
  </div>
</template>

<script>
import '../assets/profile.css'
import { buscarUsuario } from '@/services/api'

export default {
  data () {
    return {
      usuario: {
        username: '',
        email: ''
      }
    }
  },
  async created () {
    const userId = localStorage.getItem('user_id')
    if (!userId) {
      alert('Você precisa estar logado.')
      this.$router.push({ name: 'login' })
      return
    }

    try {
      const response = await buscarUsuario(userId)
      this.usuario.username = response.username
      this.usuario.email = response.email
    } catch (error) {
      alert(error.message || 'Erro ao carregar os dados do usuário.')
      this.$router.push({ name: 'login' })
    }
  },
  methods: {
    irParaEdicao () {
      this.$router.push({ name: 'editarperfil' })
    }
  }
}
</script>
