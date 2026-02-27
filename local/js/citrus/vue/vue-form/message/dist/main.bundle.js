this.BX = this.BX || {};
this.BX.Citrus = this.BX.Citrus || {};
this.BX.Citrus.Vue = this.BX.Citrus.Vue || {};
this.BX.Citrus.Vue.Form = this.BX.Citrus.Vue.Form || {};
(function (exports,ui_vue) {
	'use strict';

	/**
	 * @package citrus.vue.vue-form.message
	 */
	ui_vue.Vue.component("CitrusVueFormMessage", {
	  template: "\n\t\t<div class=\"message\" :class=\"[{error: !success}, {success: success}]\" v-if=\"needShow\">\n\t\t\t<slot name=\"messageTemplate\" v-if=\"useCustomTemplate\"></slot>\n\t\t\t<template v-else>\n\t\t\t\t<svg class=\"successful_icon\" v-if=\"!success\">\n\t\t\t\t\t<use x=\"0\" y=\"0\" xlink:href=\"#warning\"/>\n\t\t\t\t</svg>\n\t\t\t\t<svg class=\"successful_icon\" v-else>\n\t\t\t\t\t<use x=\"0\" y=\"0\" xlink:href=\"#successful\"/>\n\t\t\t\t</svg>\n\t\t\t\t<label v-html=\"message\"></label>\n\t\t\t</template>\n\t\t</div>\n\t",
	  props: {
	    useCustomTemplate: {
	      type: [Boolean],
	      default: false
	    },
	    success: {
	      type: [Boolean],
	      default: false
	    },
	    message: {
	      type: [Boolean, String],
	      default: false
	    }
	  },
	  computed: {
	    needShow: function needShow() {
	      return false !== this.message;
	    }
	  }
	});

}((this.BX.Citrus.Vue.Form.Message = this.BX.Citrus.Vue.Form.Message || {}),BX));
//# sourceMappingURL=main.bundle.js.map
