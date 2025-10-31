
<template>
  <body>
    <div id="login-container">
      <form @submit.prevent="fazerLogin">
        <div id="container">
          <div id="titulo">
            <h1>Gestão de Filmes e Séries</h1>
          </div>

          <div class="login-form">
            <h2>Login</h2>

            <div class="caixa">
              <div class="usuario">
                <input type="text" placeholder="Usuário" v-model="usuario.username" required />
              </div>

              <div class="senha">
                <input type="password" placeholder="Senha" v-model="usuario.password" required />
              </div>

              <div class="entrar">
                <input type="submit" id="login-btn" value="Entrar" />
              </div>

              <div id="cadastro-link">
                <p>
                  <router-link :to="{ name: 'cadastro' }">
                    Não tem uma conta? Cadastre-se
                  </router-link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  </body>
</template>

<script>
import '../assets/global.css'
import { authenticate } from '@/services/api'

export default {
  data () {
    return {
      usuario: {
        username: '',
        password: ''
      }
    }
  },
  methods: {
    async fazerLogin () {
      try {
        const response = await authenticate(this.usuario)
        alert(response.mensagem)

        localStorage.setItem('user_id', response._id)

        this.$router.push({ name: 'list' })
      } catch (error) {
        alert(error.message || 'Erro ao fazer login')
      }
    }
  }
}
</script>
