<template>    
    <div style="min-height: 720px; max-height: 5000px;">       
        <h3 class="mb-2 mt-3 text-center" v-if="$i18n.locale()=='kz'" >Хабарландыру</h3>
        <b-card  v-if="$i18n.locale()=='kz'"  bg-variant="light" text-variant="black" >
            <b-card-text v-for="(d,i) in contents" :key="i">
                <p v-html="d.contentText"></p>
            </b-card-text>       
        </b-card>    
    
        <h3 class="mb-2 mt-3 text-center"  v-if="$i18n.locale()=='ru'">Объявление</h3>
        <b-card  v-if="$i18n.locale()=='ru'" bg-variant="light" text-variant="black">
            <b-card-text v-for="(d,i) in contents" :key="i">
                <p v-html="d.contentTextRu"></p>
            </b-card-text>
        </b-card>
    </div>
</template>
<script>
import {apiDomain} from "@/config/config";
import axios from 'axios';
export default {
    name : "Home",
    components:{
              
    },
    
    data(){
        return{        
            contents:[]        
            
        }
    },
    created(){
       
        axios.post(apiDomain+'/login/enu/landing/getrefs',{refType:'announcement'},{})
        .then(response=>{
            this.contents=response.data;
            //  alert (JSON.stringify(response.data));
        })
        .catch(error => {
            //console.log(error.message)
            this.$bvToast.toast(error.message, {
                title: 'қате',
                autoHideDelay: 5000
            })
        }) 
    }
   

}
</script>
<style scoped>

</style>
