
<template>
  <div id="editar-container">
    <div id="container">
      <h1>Editar Perfil</h1>

      <form @submit.prevent="atualizarPerfil" class="editar-form">
        <div class="form-group">
          <label>Nome de Usuário:</label>
          <input type="text" v-model="usuario.username" required />
        </div>

        <div class="form-group">
          <label>Email:</label>
          <input type="email" v-model="usuario.email" required />
        </div>

        <div class="form-group">
          <label>
            <input type="checkbox" v-model="trocarSenha" />
            Trocar senha
          </label>
        </div>

        <div class="form-group" v-if="trocarSenha">
          <label>Nova Senha:</label>
          <input type="password" v-model="novaSenha" />
        </div>

        <div class="form-group" v-if="trocarSenha">
          <label>Confirmar Nova Senha:</label>
          <input type="password" v-model="confirmarSenha" />
        </div>

        <button type="submit" class="btn btn-primary">Salvar Alterações</button>
      </form>

      <div class="voltar">
        <router-link :to="{ name: 'perfil' }">← Voltar ao perfil</router-link>
      </div>
    </div>
  </div>
</template>

<script>
import '../assets/editarprofile.css'
import { atualizarUsuario, buscarUsuario } from '@/services/api'

export default {
  data () {
    return {
      usuario: {
        id: '',
        username: '',
        email: '',
        password: ''
      },
      novaSenha: '',
      confirmarSenha: '',
      trocarSenha: false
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
      this.usuario.id = response._id.$oid
      this.usuario.username = response.username
      this.usuario.email = response.email
    } catch (error) {
      alert(error.message || 'Erro ao carregar dados do usuário.')
      this.$router.push({ name: 'login' })
    }
  },
  methods: {
    async atualizarPerfil () {
      if (this.trocarSenha) {
        if (!this.novaSenha || this.novaSenha !== this.confirmarSenha) {
          alert('As senhas não coincidem ou estão vazias.')
          return
        }
        this.usuario.password = this.novaSenha
      } else {
        this.usuario.password = ''
      }

      try {
        const response = await atualizarUsuario(this.usuario)
        alert(response.mensagem)
        this.$router.push({ name: 'perfil' })
      } catch (error) {
        alert(error.message || 'Erro ao atualizar perfil')
      }
    }
  }
}
</script>
