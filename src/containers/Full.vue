<template>
    <div class="app">
        <AppHeader/>
        <b-container class="pt-5 mt-2" fluid style="min-height: 860px; max-height: 5000px;">
            <router-view></router-view>
        </b-container>
        <!-- <b-navbar toggleable="lg" type="dark" class="mt-5 header-color" >
          <b-navbar-brand href="javascript:void(0)"><i>{{$t('logoName')}}</i> </b-navbar-brand>
        </b-navbar> -->
   </div>
</template>

<script>


//const menujsonurl = "/admin/user/menu";

import AppHeader from '../components/AppHeader';

export default {
    
  name: 'Full',
  components: {
    AppHeader
  },
  computed: {
    name () {
      return this.$route.name
    },
    list () {
      return this.$route.matched
    }
  }
  
}
</script>
