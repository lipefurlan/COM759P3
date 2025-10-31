<template>
  <body>
    <div id="update-container">
      <form @submit.prevent="updateFilme">
        <div id="container">
          <div id="titulo">
            <h1>Atualizar Avaliação</h1>
          </div>

          <div class="update-form">
            <div class="caixa">
              <div class="form-group">
                <label for="filme_id">ID</label>
                <input
                  type="text"
                  class="form-control"
                  disabled
                  v-model="filme.id"
                  id="filme_id"
                />
              </div>

              <div class="form-group">
                <label for="filme_titulo">Título</label>
                <input
                  type="text"
                  class="form-control"
                  v-model="filme.titulo"
                  id="filme_titulo"
                  readonly
                />
              </div>

              <div class="form-group">
                <label for="filme_tipo">Tipo</label>
                <select v-model="filme.tipo" id="filme_tipo" disabled>
                  <option value="Filme">Filme</option>
                  <option value="Série">Série</option>
                </select>
              </div>

              <div class="form-group">
                <label for="filme_genero">Gênero</label>
                <input
                  type="text"
                  class="form-control"
                  v-model="filme.genero"
                  id="filme_genero"
                  readonly
                />
              </div>

              <div class="form-group">
                <label for="filme_ano">Ano</label>
                <input
                  type="text"
                  class="form-control"
                  v-model="filme.ano"
                  id="filme_ano"
                  readonly
                />
              </div>

              <div class="form-group">
                <label for="filme_avaliacao">Avaliação</label>
                <input
                  type="number"
                  class="form-control"
                  v-model="filme.avaliacao"
                  id="filme_avaliacao"
                  min="0"
                  max="10"
                  step="0.1"
                  required
                />
              </div>

              <div class="form-group">
                <label for="filme_descricao">Descrição</label>
                <textarea
                  class="form-control"
                  v-model="filme.descricao"
                  id="filme_descricao"
                  readonly
                ></textarea>
              </div>

              <div class="form-group">
                <button class="btn btn-primary">Atualizar</button>
              </div>

              <div id="voltar-link">
                <p>
                  <router-link :to="{ name: 'list' }">
                    Voltar para a lista de Filmes e Séries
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
import '../assets/update.css'
import { atualizarMidia, buscarMidia } from '@/services/api'

export default {
  data () {
    return {
      filme: {}
    }
  },
  created () {
    this.getFilmeData()
  },
  methods: {
    async getFilmeData () {
      try {
        const response = await buscarMidia(this.$route.params.id)
        this.filme = {
          id: this.$route.params.id,
          titulo: response.titulo,
          tipo: response.tipo,
          genero: response.genero,
          ano: response.ano,
          avaliacao: response.avaliacao,
          descricao: response.descricao
        }
      } catch (error) {
        alert(error.message || 'Erro ao buscar dados da mídia.')
      }
    },
    async updateFilme () {
      const avaliacao = parseFloat(this.filme.avaliacao)

      if (isNaN(avaliacao) || avaliacao < 0 || avaliacao > 10) {
        alert('Avaliação deve ser um número entre 0 e 10.')
        return
      }

      try {
        const response = await atualizarMidia(this.filme)
        this.filme = {}
        alert(response.mensagem)
        this.$router.push({ name: 'list' })
      } catch (error) {
        alert(error.message || 'Erro ao atualizar mídia.')
      }
    }
  }
}
</script>
