
<template>
  <body>
    <div id="delete-container">
      <form @submit.prevent="deleteMidia">
        <div id="container">
          <div id="titulo">
            <h1>Deletar Mídia</h1>
          </div>

          <div class="delete-form">
            <div class="caixa">
              <div class="form-group">
                <label for="midia_id">ID</label>
                <input
                  type="text"
                  class="form-control"
                  disabled
                  v-model="midia.id"
                  id="midia_id"
                />
              </div>

              <div class="form-group">
                <label for="midia_titulo">Título</label>
                <input
                  type="text"
                  class="form-control"
                  v-model="midia.titulo"
                  id="midia_titulo"
                  disabled
                />
              </div>

              <div class="form-group">
                <label for="midia_tipo">Tipo</label>
                <input
                  type="text"
                  class="form-control"
                  v-model="midia.tipo"
                  id="midia_tipo"
                  disabled
                />
              </div>

              <div class="form-group">
                <label for="midia_genero">Gênero</label>
                <input
                  type="text"
                  class="form-control"
                  v-model="midia.genero"
                  id="midia_genero"
                  disabled
                />
              </div>

              <div class="form-group">
                <label for="midia_ano">Ano</label>
                <input
                  type="number"
                  class="form-control"
                  v-model="midia.ano"
                  id="midia_ano"
                  disabled
                />
              </div>

              <div class="form-group">
                <label for="midia_avaliacao">Avaliação</label>
                <input
                  type="number"
                  class="form-control"
                  v-model="midia.avaliacao"
                  id="midia_avaliacao"
                  disabled
                />
              </div>

              <div class="form-group">
                <label for="midia_descricao">Descrição</label>
                <textarea
                  class="form-control"
                  v-model="midia.descricao"
                  id="midia_descricao"
                  disabled
                ></textarea>
              </div>

              <div class="form-group">
                <button class="btn btn-danger">Deletar</button>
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
import { buscarMidia, removerMidia } from '@/services/api'

export default {
  data () {
    return {
      midia: {}
    }
  },
  created () {
    this.getMidiaData()
  },
  methods: {
    async getMidiaData () {
      try {
        const response = await buscarMidia(this.$route.params.id)
        this.midia = {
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
    async deleteMidia () {
      try {
        const response = await removerMidia(this.midia.id)
        this.midia = {}
        alert(response.mensagem)
        this.$router.push({ name: 'list' })
      } catch (error) {
        alert(error.message || 'Erro ao deletar mídia.')
      }
    }
  }
}
</script>
