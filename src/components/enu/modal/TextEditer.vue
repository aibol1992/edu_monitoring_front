<template>
  <b-row> 
    <b-modal id="textEditerModal" :title="$t('system.editerTitle')" hide-footer @hidden="onClear" size="xl"> 
      <b-row>  
        <b-col >
          <strong><p>{{$t("home.content")}}</p></strong>
        </b-col>       
        <b-col class="text-right">
          <b-button  size="sm" variant="warning" v-b-modal.Commodal1 v-b-tooltip="{ title: $t('documentCotegorilist.textEditor.contentHistoryList')}">
            <b-icon icon="list-task" aria-hidden="true"  ></b-icon>            
          </b-button>
        </b-col>       
      </b-row>
               
      <div id="textEditer" >
        <vue-editor
          id="editor"
          useCustomImageHandler
          @image-added="handleImageAdded"
          v-model="contentForm.htmlForEditor"
        >
        </vue-editor>
      </div>
        <strong><p>{{$t("home.contentRu")}}</p></strong>
      <div id="textEditerRu" >
        <vue-editor
          id="editor"
          useCustomImageHandler
          @image-added="handleImageAdded"
          v-model="contentForm.htmlForEditorRu"
        >
        </vue-editor>     
      </div>
      <br >
      
      <b-button @click="submitForm" variant="primary" class="mr-2">{{$t('system.submitButtonText')}}</b-button>
      <b-button @click="hideModal" variant="danger">{{$t('system.close')}}</b-button>
      <ContentHistory :refreshRecordTable="refreshRecordTable"/> 
    </b-modal>
    
 </b-row>
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import ContentHistory from "@/components/enu/modal/ContentHistory";
import { VueEditor } from "vue2-editor";
import {EventBus} from '@/EventBus.js';
import axios from "axios";
import Vue from 'vue';
export default {
  components: {
    VueEditor,
    ContentHistory
  },

  data() {
    return {
      contentForm:{
        htmlForEditor: "",
        htmlForEditorRu:"",
        contentId:0,
        update:0
      },
      contents:[],     
    };
  },

  methods: {
    handleImageAdded: function(file, Editor, cursorLocation, resetUploader) {
      // An example of using FormData
      // NOTE: Your key could be different such as:
      // formData.append('file', file)

      var formData = new FormData();
      formData.append("image", file);

      axios({
        url: "https://fakeapi.yoursite.com/images",
        method: "POST",
        data: formData
      })
        .then(result => {
          const url = result.data.url; // Get url from response
          Editor.insertEmbed(cursorLocation, "image", url);
          resetUploader();
        })
        .catch(err => {
          //console.log(err);
          alert(err)
        });
    },
  
    submitForm(evt){
      evt.preventDefault();      
      if(this.contentForm.htmlForEditor=="" || this.contentForm.htmlForEditorRu==""){
            this.$bvToast.toast(Vue.i18n.translate('enu.teacherDocForm.fillAllError'), {
              variant:'danger',
              title: Vue.i18n.translate('system.errorTitle'),
              autoHideDelay: 5000
          })    
          return ;    
      }
      
      axios.post(apiDomain+'/admin/enu/kpibuisness/postannouncement',this.contentForm,{headers:getHeader()})
      .then((response)=>{
        let alertMsg = Vue.i18n.translate('system.successMsg');
        let r=response.data;
        if(r=='success'){
          this.$bvToast.toast(alertMsg, {
            variant:'success',
            title: Vue.i18n.translate('system.successTitle'),
            autoHideDelay: 5000
          });
        }
        else{         
          let errorMsg =  null;    
          if(r=='error'){
            errorMsg=Vue.i18n.translate('enu.error.unKnownError');
          } 
          this.$bvToast.toast(errorMsg, {
            variant:'danger',
            title: Vue.i18n.translate('system.errorTitle'),
            autoHideDelay: 5000
          })
        }
        this.hideModal();               
        this.onClear();
      }) 
      
      .catch(error => {
              //console.log(error.message)
              this.$bvToast.toast(error.message, {
                  variant:'danger',
                  title: Vue.i18n.translate('system.errorTitle'),
                  autoHideDelay: 5000
              })
          }
      )  
          
    },

    hideModal() {
      this.$bvModal.hide('textEditerModal');
      this.onClear();           
    },

    onClear(){
      this.contentForm={
        htmlForEditor: "",
        htmlForEditorRu:"",
        contentId:0,
        update:0
      } 
    },

    onModalShow(rData){
      this.$bvModal.show('textEditerModal')
      this.contentForm.update=1;        
      this.contentForm.contentId=rData.contentId;       
      this.contentForm.htmlForEditor=rData.contentText;
      this.contentForm.htmlForEditorRu=rData.contentTextRu;      
                         
    },
  },

  created(){    
    this.getRefs(25);
  },
  mounted(){
    var vm = this;
    EventBus.$on("toContentUpdate", (rData)=> vm.onModalShow(rData));        
  }

  
};
</script>