<template>
  <b-row>
    <b-col lg="12">
      <h3>
        <span class="bd-content-title">{{ $t('enu.userList.mainTitle') }}</span>
      </h3>
    </b-col>
    <!-- <b-col lg="4" class="mt-3">
      <DepartmentList />
    </b-col> -->
    <b-col lg="12" class="mt-3 ">
      <b-row>
        <b-col lg="12">
          <h5>
            <span class="bd-content-title">{{ $t('userPage.userList') }}</span>
          </h5>
        </b-col>
        <b-col lg="12">
          <b-row>
            <b-col lg="6">
              <b-button size="sm" class="mr-2 btn-clr" v-b-modal.userModal @click="resetUserForm">
                <b-icon icon="plus" scale="1.5"></b-icon>
                {{ $t('system.newButton') }}
              </b-button>           
            </b-col>
            <b-col lg="4">
              <b-input-group size="sm" class="mb-2">
                <b-input-group-prepend is-text>
                  <b-icon icon="search"></b-icon>
                </b-input-group-prepend>
                <b-form-input v-model="filter" type="search" id="filterInput" :placeholder="$t('system.searchText')"
                  class="float-right"></b-form-input>
              </b-input-group>
            </b-col>
            <b-col lg="2" class="text-right">
              <strong>{{ $t('system.recordCountText') }}:</strong> {{ totalRows }}
            </b-col>
          </b-row>
        </b-col>

        <b-col lg="12">
          <b-row class="pb-3">
            <b-col lg="6">
              <select class="form-control w-100" id="departmentId" v-model="departmentId" @change="refreshTable()"
                size="sm">
                <option value=0>{{ $t('comboChooseText') }}</option>
                <option v-for="(d, k) in departments" :key="k" :value="d.departmentId">
                  {{ $i18n.locale() == 'kz' ? d.departmentName : d.departmentNameRu }}
                </option>
              </select>

            </b-col>
            
            <b-col lg="6">
              <select class="form-control w-100" id="roleId" v-model="roleId" @change="refreshTable()">
                <option value=0>{{ $t('comboChooseText') }}</option>

                <option v-for="(d, k) in roles" :key="k" :value="d.roleId">
                  {{ $i18n.locale() == 'kz' ? d.roleDefination : d.roleDefinationRu }}
                </option>
              </select>
            </b-col>

          </b-row>
        </b-col>
        <b-table ref="userTable" striped hover selectable :items="userProvider" :fields="fields" :busy.sync="isBusy"
          :current-page="currentPage" :per-page="perPage" :filter="filter" :select-mode="selectMode"
          selected-variant="danger" >

          <template v-if="selectedRows.length == 1" v-slot:cell(userId)="{ rowSelected }">
            <template v-if="rowSelected">
              <span aria-hidden="true">&check;</span>
              <span class="sr-only">Selected</span>
            </template>

            <template v-else>
              <span aria-hidden="true">&nbsp;</span>
              <span class="sr-only">Not selected</span>
            </template>
          </template>

          <template #head(fullName)="data">
            <span class="text-clr">{{ $t(data.label) }}</span>
          </template>

          <template v-slot:cell(fullName)="row">
            <span style="max-width:600px; word-wrap:break-word; display:inline-block;">{{ row.item.lastName + " " }}{{
          row.item.firstName + " " }}{{ row.item.thirName }}</span>
          </template>

          <template #head(userName)="data">
            <span class="text-clr">{{ $t(data.label) }}</span>
          </template>

          <template v-slot:cell(userName)="row">
            {{ row.item.userName }}
          </template>

          <template #head(roleName)="data">
            <span class="text-clr">{{ $t(data.label) }}</span>
          </template>

          <template v-slot:cell(roleName)="row">
            {{ $i18n.locale() == 'kz' ? row.item.roleName : row.item.roleNameRu }}
          </template>

          <!-- <template #head(workPosition)="data">
            <span class="text-clr">{{ $t(data.label) }}</span>
          </template>

          <template v-slot:cell(workPosition)="row">
            {{ $i18n.locale() == 'kz' ? row.item.workPosition : row.item.workPositionRu }}
          </template> -->

          <template #head(subdivisionName)="data">
            <span class="text-clr">{{ $t(data.label) }}</span>
          </template>

          <template v-slot:cell(subdivisionName)="row">
            {{ $i18n.locale() == 'kz' ? row.item.subdivisionName : row.item.subdivisionNameRu }}
          </template>

          <template #head(departmentName)="data">
            <span class="text-clr">{{ $t(data.label) }}</span>
          </template>

          <template v-slot:cell(departmentName)="row">
            <span>{{ $i18n.locale() == 'kz' ? row.item.departmentName : row.item.departmentNameRu }}</span>
          </template>
          <template #head(cathedraName)="data">
            <span class="text-clr">{{ $t(data.label) }}</span>
          </template>
          <template v-slot:cell(cathedraName)="row">
            {{ $i18n.locale() == 'kz' ? row.item.cathedraName : row.item.cathedraNameRu }}
          </template>

          <template #head(phoneNumber)="data">
            <span class="text-clr">{{ $t(data.label) }}</span>
          </template>

          <template #head(docActions)="data">
            <span class="text-clr">{{ $t(data.label) }}</span>
          </template>

          <template v-slot:cell(docActions)="row">       
            <b-row>
              <b-button pill size="sm" v-b-tooltip :title="$t('system.updateButton')"
              variant="primary" class="mr-2 " @click="updateRecord(row.item.userId)">
              <b-icon icon="pencil-square" aria-hidden="true"></b-icon>
            </b-button>
          
            <!-- <b-button pill size="sm" v-if="row.item.academicDegree==0" v-b-tooltip :title="$t('teacherModule.noAccessAddDoc')" variant="info" class="mr-2 "
              @click="updateRecord(row.item.userId)">
              <b-icon icon="lock" aria-hidden="true"></b-icon>
            </b-button>
            <b-button pill size="sm" v-if="row.item.academicDegree==1" v-b-tooltip :title="$t('teacherModule.noAccessAddDoc')" variant="info" class="mr-2 "
              @click="updateRecord(row.item.userId)">
              <b-icon icon="unlock" aria-hidden="true"></b-icon>
            </b-button> -->
        
            <b-button pill size="sm" variant="danger"  class="float-left" v-b-tooltip
              :title="$t('system.deleteButton')" @click="deleteRecord(row.item.userId)">
              <b-icon icon="x-circle" aria-hidden="true"></b-icon>
            </b-button> 
            </b-row>   
            
          </template>

          <template v-slot:table-busy>
            <div class="text-center text-primary my-2">
              <b-spinner class="align-middle"></b-spinner>
              <strong>Жүктелуде...</strong>
            </div>
          </template>
        </b-table>
        <b-pagination v-model="currentPage" :total-rows="totalRows" :per-page="perPage" align="fill" size="sm"
          class="my-0 custom-pagination"></b-pagination>

        <b-modal id="userModal" :title="$t('userList.userModal')" @hidden="resetUserForm" @show="onModalShown"
          hide-footer size="xl">
          <b-form v-on:submit.prevent="submitUser">
            <b-form-row class="mb-3">
              <b-col sm="auto" md="12">
                <label for="userRoleName">{{ $t('userList.role') }}</label>
                <select class="form-control" id="userRoleName" v-model="userForm.userRoleId">
                  <option value=0>{{ $t('comboChooseText') }}</option>
                  <option v-for="(d, k) in roles" :key="k" :value="d.roleId">
                    {{ $i18n.locale() == 'kz' ? d.roleDefination : d.roleDefinationRu }}
                  </option>
                </select>
              </b-col>

              <b-col sm="auto" md="12">
                <label for="subdivision">{{ $t('enu.addDocument.subdivision') }}</label>
                <select v-model="userForm.subdivisionId" id="subdivisionId" class="form-control ">
                  <option value=0>{{ $t('comboChooseText') }}</option>
                  <option v-for="(sd, k) in subdivisions" :key="k" :value="sd.subdivisionId">
                    {{ $i18n.locale() == 'kz' ? sd.subdivisionName : sd.subdivisionNameRu }}
                  </option>
                </select>

              </b-col>
              <b-col sm="auto" md="12">
                <label for="userType">{{ $t('userList.userFormTypeText') }}</label>
                <select class="form-control" id="userType" v-model="userForm.departmentId">
                  <option value=0>{{ $t('comboChooseText') }}</option>

                  <option v-for="(d, k) in departments" :key="k" :value="d.departmentId">
                    {{ $i18n.locale() == 'kz' ? d.departmentName : d.departmentNameRu }}
                  </option>
                </select>
              </b-col>
              <b-col sm="auto" md="12">
                <label for="cathedra">{{ $t('enu.doccathedraList.chooseBlock') }}</label>

                <select v-model="userForm.cathedraId" id="cathedraId" class="form-control">
                  <option value=0>{{ $t('comboChooseText') }} </option>
                  <option v-for="(c, k) in cathedraes.filter(c => c.departmentId == userForm.departmentId)" :key="k"
                    :value=c.cathedraId>
                    {{ $i18n.locale() == 'kz' ? c.cathedraName : c.cathedraNameRu }}</option>
                </select>

              </b-col>

              <!-- <b-col sm="auto" md="12">
                <label for="isDegree">{{ $t('enu.doccathedraList.acDegree') }}</label>
                <b-form-checkbox id="isDegree" v-model="userForm.isDegree1"></b-form-checkbox>
              </b-col> -->

              <b-col sm="auto" md="12">
                <label for="lastName">{{ $t('userList.lastName') }}</label>
                <b-form-input id="lastName" v-model="userForm.lastName" required
                  :placeholder="$t('userList.lastName')"></b-form-input>
              </b-col>
              <b-col sm="auto" md="12">
                <label for="firstName">{{ $t('userList.firstName') }}</label>
                <b-form-input id="firstName" v-model="userForm.firstName" required
                  :placeholder="$t('userList.firstName')"></b-form-input>
              </b-col>
              <b-col sm="auto" md="12">
                <label for="thirName">{{ $t('userList.thirName') }}</label>
                <b-form-input id="thirName" v-model="userForm.thirName"
                  :placeholder="$t('userList.thirName')"></b-form-input>
              </b-col>
              <b-col sm="auto" md="12">
                <label>{{ $t('enu.landing.teacherForm.regNumber') }}</label>
                <input class="form-control" v-model="userForm.userName" type="Text" required
                  :placeholder="$t('enu.landing.teacherForm.regNumber')" />
              </b-col>
              <!-- <b-col sm="auto" md="12">
                <label for="userPhone">{{ $t('userList.phoneNumber') }}</label>
                <b-form-input id="userPhone" v-model="userForm.userPhone" type="Text" required
                  :placeholder="$t('userList.phoneNumber')"></b-form-input>
              </b-col> -->
              <b-col sm="auto" md="12">
                <label for="userPassword">{{ $t('userList.userForm.password') }}</label>
                <b-form-input id="userPassword" v-model="userForm.userPassword" type="password" required
                  :placeholder="$t('userList.userForm.password')"></b-form-input>
              </b-col>
            </b-form-row>
            <b-button type="submit" variant="primary" class="mr-2">{{ $t('system.submitButtonText') }}</b-button>
            <b-button type="reset" variant="danger">{{ $t('system.cancelButtonText') }}</b-button>
          </b-form>
        </b-modal>
       
      </b-row>
    </b-col>
  </b-row>
</template>

<script>
import axios from 'axios';
import { apiDomain, getHeader, logoutMain } from "../config/config";
// import DepartmentList from "@/components/enu/comps/DepartmentList";
import Vue from 'vue'

export default {

  name: 'Users',
  components: {
    // DepartmentList,
    
  },
  data() {
    return {

      fields: [
        {
          key: 'userId',
          label: 'ID'
        },
        {
          key: 'fullName',
          label: 'userPage.fullName',
        },

        {
          key: 'userName',
          label: 'enu.landing.teacherForm.regNumber',
        },
        {
          key: 'roleName',
          label: 'userList.role',
        },
        // {
        //   key: 'workPosition',
        //   label: 'enu.landing.teacherForm.workPosition',
        // },

        {
          key: 'departmentName',
          label: 'userList.departmentName',
        },

        {
          key: 'cathedraName',
          label: 'userList.cathedraName',
        },


        {
          key: 'subdivisionName',
          label: 'userList.subdivisionName',
        },
        {
          key: 'docActions',
          label: 'enu.teacherDocList.docActions',
          thStyle: { "width": "170px" }
        }

      ],
      isBusy: false,
      totalRows: 0,
      currentPage: 1,
      perPage: 20,
      tableVariant: 'light',
      filter: "",
      selectMode: 'multi',
      selectedRows: [],

      userForm: {
        userId: 0,
        lastName: "",
        firstName: "",
        thirName: "",
        userName: "",
        userPhone: "",
        userPassword: "",
        userType: 0,
        loanLimit: 0,
        cathedraId: 0,
        departmentId: 0,
        subdivisionName: "",
        subdivisionNameRu: "",
        subdivisionId: 0,
        isDegree1: false,
        isDegree: false,
        userRoleId: 0,
        isUpdate: 0,
        positionId: 0
      },

      subdivisions: [],
      departments: [],
      cathedraes: [],
      roles: [],
      userRoles: [],
      positions: [],
      cathedraId: 0,
      departmentId: 0,
      roleId: 0,
      allSelected: false,
      indeterminate: false,

    }
  },
  methods: {

    toggleAll() {
      if (this.allSelected) {
        this.userForm.docCats = [];
      }
      else {
        this.docCats.forEach(d => {
          if (this.userForm.docCats.filter(o => parseInt(o) == parseInt(d)).length == 0) {
            this.userForm.docCats.push(d.docCatId);
          }
        });
      }
    },

    deleteRecord(userId) {
      let warn = confirm(Vue.i18n.translate('system.confirmMsg'));
      if (warn) {
        if (userId> 0) {
          axios.post(apiDomain + '/admin/delivery/deleteUser', {userId}, { headers: getHeader() })
            .then(() => {
              this.$refs.userTable.refresh();
            })
            .catch(error => {
              this.$bvToast.toast(error.message, {
                title: 'қате',
                autoHideDelay: 5000
              })
            })
        }
      }

    },
    updateRecord(userId) {
      this.resetUserForm();     

        if (userId > 0) {
          axios.get(apiDomain + '/admin/getuser/' + userId, { headers: getHeader() })
            .then(response => {
              this.userForm = response.data;
              this.userForm.isDegree1 = response.data.isDegree;
              this.$bvModal.show('userModal')
            })
            .catch(error => {
              this.$bvToast.toast(error.message, {
                title: 'қате',
                autoHideDelay: 5000
              })
            })
        }
      
    },

    resetUserForm() {
      this.userForm = {
        userId: 0,
        lastName: "",
        firstName: "",
        thirName: "",
        userName: "",
        userPhone: "",
        userPassword: "",
        userRoleId: 0,
        userType: 0,
        loanLimit: 0,
        departmentId: 0,
        cathedraId: 0,
        subdivisionId: 0,
        isDegree1: false,
        isDegree: false,
        positionId: 0
      }
    },

    refreshTable() {
      this.$refs.userTable.refresh();
    },

    submitUser(evt) {

      evt.preventDefault();
      if (!this.userForm.docCats) {
        this.userForm.docCats = [];
      }
      if (this.userForm.isDegree1) {
        this.userForm.isDegree = true;
      } else {
        this.userForm.isDegree = false;
      }
      axios.post(apiDomain + '/admin/core/postuser/', this.userForm, { headers: getHeader() })
        .then(response => {
          let localVariant = "info";
          let alertMsg = Vue.i18n.translate('system.successMsg');
          if (response.data === 'dublicated') {
            alertMsg = Vue.i18n.translate('system.dublicationMsg');
            localVariant = "danger";
          }
          if (response.data === 'noPassword') {
            alertMsg = Vue.i18n.translate('enu.teacherDocForm.fillAllError');
            localVariant = "danger";
          }
          else {
            this.$bvModal.hide('userModal')

            this.$refs.userTable.refresh()
          }
          this.resetUserForm();
          this.$bvToast.toast(alertMsg, {
            variant: localVariant,
            title: Vue.i18n.translate('system.successTitle'),
            autoHideDelay: 5000
          })

        })

        .catch(error => {
          this.$bvToast.toast(error.message, {
            variant: 'danger',
            title: Vue.i18n.translate('system.errorTitle'),
            autoHideDelay: 5000
          })
        }

        )

    },

   
    userProvider(ctx) {
      this.isBusy = false
      ctx.departmentId = this.departmentId;
      ctx.roleId = this.roleId;
      let promise = axios.post(apiDomain + '/admin/delivery/userlist', ctx, { headers: getHeader() });
      return promise.then((response) => {
        const result = response.data;
        this.isBusy = false
        this.totalRows = result.recordCount;
        return (result.items)
      }).catch(error => {
        this.isLoad = false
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
      });
    },

    getRefs(refType) {
      axios.get(apiDomain + '/admin/delivery/refs/' + refType, { headers: getHeader() })
        .then(response => {
          if (refType == 3) {
            this.userRoles = this.userRoles.concat(response.data);
          }
          if (refType == 15) {
            this.departments = response.data;

          }
          if (refType == 16) {
            this.roles = response.data;
          }

        })
        .catch(error => {
          this.$bvToast.toast(error.message, {
            title: 'қате',
            autoHideDelay: 5000
          })
        }
        )
    },

    getEnuRefs(refType) {
      axios.post(apiDomain + '/admin/enu/ref/getdatalist', { refType: refType }, { headers: getHeader() })
        .then(response => {

          if (refType == 'cathedra') {
            this.cathedraes = response.data;
          }
          if (refType == 'subdivision') {
            this.subdivisions = response.data;
          }
          if (refType == 'position') {
            this.positions = response.data;
          }
        })
        .catch(error => {
          this.$bvToast.toast(error.message, {
            title: 'қате',
            autoHideDelay: 5000
          })
        }
        )
    },
    onModalShown() {
      this.getRefs(15);
      this.getEnuRefs("cathedra");
      this.getEnuRefs('subdivision');
      this.getEnuRefs('position');
    },

  },
  created() {
    this.getRefs(3);
    this.getRefs(15);
    this.getRefs(16);
  }

}
</script>
