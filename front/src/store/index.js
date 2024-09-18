import { createStore } from 'vuex'

import HomeMovies from './modules/HomeMovies/index'

export default createStore({
  modules: {
    HomeMovies
  }
})