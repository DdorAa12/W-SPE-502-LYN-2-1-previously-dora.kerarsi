const actions = {
    setActualProfile ({ commit }, profileId) {
        window.localStorage['actual_profile'] = JSON.stringify(profileId)
        commit('SET_ACTUAL_PROFILE', profileId)
    },
}

export default actions