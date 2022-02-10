<template>
<b-row>
 
  <b-modal id="textEditerModal" :title="$t('system.editerTitle')" hide-footer  size="xl"> 
  
    <strong><p>{{$t("home.content")}}</p></strong>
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
    <!-- <b-button type="submit" variant="primary">{{$t("system.submitButtonText")}}</b-button> -->
    <b-button @click="submitForm" variant="primary" class="mr-2">{{$t('system.submitButtonText')}}</b-button>
    <!-- <b-button @click=" getContentValue"> Click</b-button> -->
 </b-modal>
 </b-row>
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import { VueEditor } from "vue2-editor";
import axios from "axios";
export default {
  components: {
    VueEditor
  },

  data() {
    return {
      contentForm:{
      htmlForEditor: "",
      htmlForEditorRu:"",
      contentId:2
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
          console.log(err);
        });
    },

    getRefs(refType){
      axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})
      .then(response=>{          
        if(refType==25){
          this.contents=response.data;         
          this.contentForm.htmlForEditor=this.contents[0].contentText;
          this.contentForm.htmlForEditorRu=this.contents[0].contentTextRu;
        }                      
      })
      .catch(() => {
          //console.log(error.message)
          //alert("server dr aldaa uuslee");
      })
       
    }, 
          
    submitForm(evt){
      evt.preventDefault();
      axios.post(apiDomain+'/admin/enu/kpibuisness/postannouncement',this.contentForm,{headers:getHeader()})
      .then(()=>{
        // alert(this.htmlForEditor);            
        this.$bvModal.hide('textEditerModal')  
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
          
    }
  },

  created(){    
    this.getRefs(25);
    
       
  },

  
};
</script>