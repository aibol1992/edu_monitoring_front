<template>
  <div class="pt-4">
    <b-navbar toggleable="lg" type="dark" class="fixed-top header-color">
      <b-navbar-brand href="#">{{ $t('logoName') }}</b-navbar-brand>
      <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>

      <b-collapse id="nav-collapse" is-nav>
        <b-navbar-nav tabs>
          <b-nav-item v-if="hasRole('ROLE_ADMIN')" href="/#/users">{{ $t('mainMenu.users') }}</b-nav-item>
          <b-nav-item v-if="hasRole('ROLE_ADMIN')" href="/#/documentcategorylist">{{
            $t('mainMenu.documentCategoryList') }}</b-nav-item>      
          <b-nav-item v-if="hasRole('ROLE_ADMIN') " href="/#/StructureLists">{{$t('mainMenu.Subdivisions')}}</b-nav-item>  
          <!-- <b-nav-item v-if="hasRole('ROLE_ADMIN') " href="/#/AllRealTeachForAdmin">{{$t('mainMenu.AllRealTeachForAdmin')}}</b-nav-item> -->
          <!--<b-nav-item v-if="hasRole('ROLE_ADMIN') " href="/#/logTeacher">{{$t('mainMenu.logTeacher')}}</b-nav-item> -->

          <b-nav-item v-if="hasRole('ROLE_TEACHER')" href="/#/teacherdoclist">{{
            $t('mainMenu.fillDocument') }}</b-nav-item>
          <b-nav-item v-if="hasRole('ROLE_TEACHER')" href="/#/ComplaintList">{{
            $t('enu.teacherDocList.appeal') }}</b-nav-item>
          <b-nav-item v-if="hasRole('ROLE_TEACHER') && loginedUser.subdivisionId != 0" href="/#/DepartmentEmployeeList">{{
            $t('enu.teacherDocList.Employe') }}</b-nav-item>
          <b-nav-item v-if="hasRole('ROLE_TEACHER') && loginedUser.subdivisionId != 0" href="/#/ComplaintListForExpert">{{
            $t('enu.teacherDocList.appeals') }}</b-nav-item>

          <b-nav-item v-if="hasRole('ROLE_CHECKER')" href="/#/CommissionList">{{
            $t('mainMenu.CommissionList') }}</b-nav-item>

          <b-nav-item v-if="hasRole('ROLE_ASRECTOR')" href="/#/ProRecktorPage">{{
            $t('mainMenu.ProRecktorPage') }}</b-nav-item>

          <b-nav-item-dropdown v-if="hasRole('ROLE_SUPERVISER')" :text="$t('enu.docCatList.chooseBlock')" right>
            <b-dropdown-item v-for="block in blocks" :key="block.blockId" @click="selectBlock(block.blockId)"
              :href="'/#/SuperviserAllReport/'">
              {{ $i18n.locale() === 'kz' ? block.blockName : block.blockNameRu }}
            </b-dropdown-item>
          </b-nav-item-dropdown>
          <b-nav-item v-if="hasRole('ROLE_SUPERVISER')" href="/#/AllComplaintList">{{ $t('mainMenu.Complaintlist')
          }}</b-nav-item>
          <!-- <b-nav-item v-if="hasRole('ROLE_SUPERVISER') " href="/#/CountParticipant">{{$t('mainMenu.CountParticipant')}}</b-nav-item> -->
          <!-- <b-nav-item v-if="hasRole('ROLE_SUPERVISER') " href="/#/DecanReportTemplate">{{$t('mainMenu.DecanReportTemplate')}}</b-nav-item> -->
          <!-- <b-nav-item v-if="hasRole('ROLE_SUPERVISER') " href="/#/TextEditer">{{$t('mainMenu.TextEditer')}}</b-nav-item> -->
          <!-- <b-nav-item v-if="hasRole('ROLE_SUPERVISER') " href="/#/AllComplaintList">{{$t('mainMenu.Complaintlist')}}</b-nav-item> -->
          <!-- <b-nav-item v-if="hasRole('ROLE_SUPERVISER') " href="/#/logTeacher">{{$t('mainMenu.logTeacher')}}</b-nav-item>  -->
        </b-navbar-nav>

        <!-- Right aligned nav items -->
        <b-navbar-nav class="ml-auto">
          <b-nav-item-dropdown right class="pt-3">
            <template #button-content>
              <b-icon icon="globe" aria-hidden="true"></b-icon>
              {{ $t('mainMenu.currentLang') }}
            </template>
            <b-dropdown-item href="javascript:void(0)" v-for="locale in $i18n.locales()" :key="'i81n-' + locale"
              @click="$i18n.set(locale)">
              <b-icon icon="globe" aria-hidden="true" />
              {{ locale }}
            </b-dropdown-item>

          </b-nav-item-dropdown>

          <b-nav-item-dropdown right>
            <template #button-content>
              <b-avatar variant="info" :src="imageUrl" size="3em"></b-avatar>
            </template>
            <!-- <b-dropdown-item href="javascript:void(0)">Құпия сөз</b-dropdown-item> -->
            <b-dropdown-item variant="success" class="align-baseline">
              {{ loginedUser.lastName }} {{ loginedUser.firstName }} {{ loginedUser.thirdName }}
            </b-dropdown-item>

            <b-dropdown-item href="javascript:void(0)" class="text-clr" @click="logOut">
              <b-icon icon="power" aria-hidden="true"></b-icon>
              {{ $t('logOut') }}
            </b-dropdown-item>
          </b-nav-item-dropdown>

        </b-navbar-nav>
      </b-collapse>
    </b-navbar>

  </div>
</template>

<script>
import { mapActions, mapState } from 'vuex';
import axios from 'axios';
import { apiDomain, getHeader, logoutMain } from "../config/config";
import Vue from "vue";
import { EventBus } from '@/EventBus.js';
export default {
  name: 'AppHeader',
  data() {
    return {
      statisticData: null,
      showOrderLoanModal: false,
      imageUrl: "",
      blocks: [],
      defaultBlockId: 0
    }
  },
  components: {

  },
  methods: {
    selectBlock(blockId) {
      EventBus.$emit('blockSelected', blockId);
    },
    getRefs(refType) {
      axios.post(apiDomain + '/admin/enu/ref/getdatalist', { refType: refType }, { headers: getHeader() })
        .then(response => {
          if (refType == 'block') {
            this.blocks = response.data;
          }

        })
        .catch(error => {
          this.isBusy = false
          if (error.message == "Request failed with status code 401") {
            this.$bvToast.toast(Vue.i18n.translate('system.inTime') + "!!!", {
              title: Vue.i18n.translate('system.errorTitle'),
              toaster: 'b-toaster-top-center',
              autoHideDelay: 5000,
              variant: "danger",
            })
            setTimeout(logoutMain, 3000);
          } else {
            this.$bvToast.toast(error.message, {
              title: Vue.i18n.translate('system.errorTitle'),
              toaster: 'b-toaster-top-center',
              autoHideDelay: 5000,
              variant: "danger",
            })
          }
          return [];
        })
    },
    showLoanModal() {
      this.showOrderLoanModal = true;
      this.$bvModal.show("orderLoanModal");
    },
    getStatistic() {
      this.statisticData = null;
      axios.get(apiDomain + '/admin/getstatistic', { headers: getHeader() })
        .then(response => {
          this.statisticData = response.data;

        })
        .catch((error) => {
          alert(error.message)
        })
    },
    logOut: function () {
      //token tazartatyn jer     
      axios.post(apiDomain + '/logout')
        .then(function () {
          window.localStorage.removeItem("authUser");
          window.localStorage.clear();
          window.location.href = "/#/home";
        })
        .catch(function () {
          window.localStorage.removeItem("authUser");
          window.localStorage.clear();
          window.location.href = "/#/home";
        })

    },
    ...mapActions([
      'setDeliveryRefs',
      'setDeliveryFormObject'
    ]),
    newDelivery() {
      let reqData = { deliveryId: 0 };
      this.setDeliveryFormObject(reqData);
      if (this.$route.name.trim() != 'NewDelivery') {
        this.$router.push({ name: 'NewDelivery' });
      }

    },

    decodeBase64ToImage() {
      const img = new Image();
      img.src = 'data:image/jpeg;base64,' + this.loginedUser.imagePath;
      img.onload = () => {
        this.imageUrl = img.src;
      };

    },

    doCalculation1() {
      let roleName1 = 'ADMIN';
      let roleName2 = "MANAGER";
      if (this.hasRole(roleName1) || this.hasRole(roleName2)) {
        this.$router.push({ name: 'Calculation' });
      }
      else {
        this.$bvToast.toast("only Admin", {
          title: 'Қате туралы ақпарат',
          autoHideDelay: 5000
        })
      }
    },
    hasRole(roleName) {
      if (this.loginedUser) {
        this.decodeBase64ToImage();
        //console.log("OSI :"+ JSON.stringify(this.loginedUser));
        if (this.loginedUser.roles) {
          let roleNames = this.loginedUser.roles;
          if (roleNames.length > 0) {
            for (let r = 0; r < roleNames.length; r++) {

              if (roleNames[r].roleName === roleName) {

                return true;
              }
            }
          }
          else {
            return false;
          }
        }
      }

      return false;
    },

  },
  created() {
    this.getRefs("block");

  },
  
  computed: {
    ...mapState([
      'loginedUser'
    ]),
  },
}
</script>
<style scoped>
.pulse {

  display: inline-block;
  margin-top: 5px;

  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: #007bff;
  cursor: pointer;
  box-shadow: 0 0 0 rgba(204, 169, 44, 0.4);
  animation: pulse 1s infinite;
}

.pulse:hover {
  animation: none;
}

@-webkit-keyframes pulse {
  0% {
    -webkit-box-shadow: 0 0 0 0 rgba(204, 169, 44, 0.4);
  }

  70% {
    -webkit-box-shadow: 0 0 0 10px rgba(204, 169, 44, 0);
  }

  100% {
    -webkit-box-shadow: 0 0 0 0 rgba(204, 169, 44, 0);
  }
}

@keyframes pulse {
  0% {
    -moz-box-shadow: 0 0 0 0 rgba(204, 169, 44, 0.4);
    box-shadow: 0 0 0 0 rgba(204, 169, 44, 0.4);
  }

  70% {
    -moz-box-shadow: 0 0 0 10px rgba(204, 169, 44, 0);
    box-shadow: 0 0 0 10px rgba(204, 169, 44, 0);
  }

  100% {
    -moz-box-shadow: 0 0 0 0 rgba(204, 169, 44, 0);
    box-shadow: 0 0 0 0 rgba(204, 169, 44, 0);
  }
}
</style>
