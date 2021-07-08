<template>
    <div class="app">
        <AppHeader/>
        <b-container class="pt-5 mt-2" fluid>
            <router-view></router-view>
        </b-container>
        <b-navbar toggleable="lg" type="dark" class="mt-5" variant="info">
          <b-navbar-brand href="javascript:void(0)"><i>{{$t('logoName')}}</i> </b-navbar-brand>
        </b-navbar>
   </div>
</template>

<script>

import axios from 'axios';
//const menujsonurl = "/admin/user/menu";
import {apiDomain,getHeader} from "../config/config";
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
