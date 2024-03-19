<template>
    <div>
        <b-input-group size="sm" class="mb-2">
            <b-input-group-prepend is-text>
                <b-icon icon="search"></b-icon>
            </b-input-group-prepend>
            <b-form-input v-model="filter" type="search" id="colorInput" size="sm"
                :placeholder="$t('system.searchText')" class="no-print" @input="userProvider">
            </b-form-input>

        </b-input-group>
        <span v-if="filter !== ''" class="float-right">{{ $t('system.finded') }}: {{ totalRows }}</span>
        <b-list-group>
            <b-list-group-item v-for="user in searchResults" :key="user.userId"
                :class="{ 'active': selectedItem && selectedItem.userId === user.userId }">
                {{ user.lastName }} {{ user.firstName }} {{ user.thirName }}
                <b-button pill size="sm" @click="lockByUserId(user.userId)" class="text-right mr-2"
                    variant="danger" v-b-tooltip="{ title: $t('system.access') }">
                    <b-icon icon="lock" aria-hidden="true"></b-icon>
                </b-button>
            </b-list-group-item>
        </b-list-group>

        
    </div>
</template>

<script>
import axios from 'axios';
import { apiDomain, getHeader } from "@/config/config";
import Vue from "vue";
import { EventBus } from '@/EventBus.js';

export default {
    name: "YourComponent",
    props: { type: Number },
    data() {
        return {
           
            filter: '',
            searchResults: [],
            selectedItem: null,
            totalRows: 0,
            userId: 0,          
           
        };
    },
    methods: {
       
        lockByUserId(id) {
            if (id > 0) {
                let type = this.type;
                axios.post(apiDomain + '/admin/enu/kpibuisness/addAccessById', { id, type }, { headers: getHeader() })
                    .then(() => {
                        this.filter="";
                        this.searchResults=[],
                        EventBus.$emit('accessListReload');
                        if(this.type==1){
                            EventBus.$emit('accessStatus', 47);
                        }
                        if(this.type==2){
                            EventBus.$emit('accessStatus', 48);
                        }
                        if(this.type==3){
                            EventBus.$emit('accessStatus', 49);
                        }

                        if(this.type==4){
                            EventBus.$emit('accessStatus', 50);
                        }
                        
                      
                    })
                    .catch(error => {
                        //console.log(error.message)
                        this.$bvToast.toast(error.message, {
                            variant: 'danger',
                            title: Vue.i18n.translate('system.errorTitle'),
                            autoHideDelay: 5000
                        })
                    }
                    )
            }

        },

        selectUser(user) {
            this.selectedItem = user;
            this.filter = ""
        },
        userProvider() {
            if (this.filter.length > 2) {
                let ctx = {
                    filter: this.filter
                };

                axios.post(apiDomain + '/admin/delivery/userFind', ctx, { headers: getHeader() })
                    .then(response => {
                        const result = response.data;
                        this.searchResults = result.items;
                        this.totalRows = result.recordCount;
                    }).catch(error => {
                        this.$bvToast.toast(Vue.i18n.translate('system.notDefined') + error.message, {
                            title: Vue.i18n.translate('system.errorTitle'),
                            toaster: 'b-toaster-top-center',
                            autoHideDelay: 5000,
                            variant: "danger",
                        });
                        this.searchResults = [];

                    });
            } else {
                this.searchResults = [];
            }
        },


    }
};
</script>

<style>
.active {
    background-color: blue !important;
    color: white;
}
</style>
