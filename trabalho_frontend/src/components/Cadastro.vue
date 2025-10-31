
<template>
  <body>
    <div id="cadastro-container">
      <form @submit.prevent="cadastrarUsuario">
        <div id="container">
          <div id="titulo">
            <h1>Gestão de Filmes e Séries</h1>
          </div>

          <div class="cadastro-form">
            <h2>Cadastro</h2>

            <div class="caixa">
              <div class="usuario">
                <input
                  type="text"
                  placeholder="Usuário"
                  v-model="usuario.username"
                  required
                />
              </div>

              <div class="email">
                <input
                  type="email"
                  placeholder="Email"
                  v-model="usuario.email"
                  required
                />
              </div>

              <div class="senha">
                <input
                  type="password"
                  placeholder="Senha"
                  v-model="usuario.password"
                  required
                />
              </div>

              <div class="repetir-senha">
                <input
                  type="password"
                  placeholder="Repita a senha"
                  v-model="repetirSenha"
                  required
                />
              </div>

              <div class="entrar">
                <input type="submit" id="login-btn" value="Cadastrar" />
              </div>

              <div id="cadastro-link">
                <p>
                  <router-link :to="{ name: 'login' }">
                    Já tem uma conta? Faça login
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
import { cadastrarUsuario } from '@/services/api'

export default {
  data () {
    return {
      usuario: {
        username: '',
        email: '',
        password: ''
      },
      repetirSenha: ''
    }
  },
  methods: {
    async cadastrarUsuario () {
      if (this.usuario.password !== this.repetirSenha) {
        alert('As senhas não coincidem!')
        return
      }

      try {
        const response = await cadastrarUsuario(this.usuario)
        alert(response.mensagem)
        this.$router.push({ name: 'login' })
      } catch (error) {
        alert(error.message || 'Erro ao cadastrar')
      }
    }
  }
}
</script>
