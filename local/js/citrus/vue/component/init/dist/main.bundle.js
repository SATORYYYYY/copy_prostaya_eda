this.BX = this.BX || {};
this.BX.Citrus = this.BX.Citrus || {};
this.BX.Citrus.Vue = this.BX.Citrus.Vue || {};
(function (exports,ui_vue) {
	'use strict';

	/**
	 * Класс конструктор для инициализации компонента
	 */

	var CitrusComponentInit = /*#__PURE__*/function () {
	  /**
	   */
	  function CitrusComponentInit() {
	    babelHelpers.classCallCheck(this, CitrusComponentInit);
	    this.params = null;
	    this.vueComponent = null;
	    this.signedParameters = null;
	    this.componentName = null;
	  }
	  /**
	   * Динамическое создание компонента
	   * @returns {Init}
	   */


	  babelHelpers.createClass(CitrusComponentInit, [{
	    key: "create",
	    value: function create(component, params) {
	      var obComponentInit = new CitrusComponentInit();
	      obComponentInit.params = Object.assign({}, params);
	      obComponentInit.vueComponent = Object.assign({}, component);
	      obComponentInit.setParams();
	      return ui_vue.Vue.createApp(obComponentInit.vueComponent);
	    }
	    /**
	     * Фиксируем параметры компонента
	     * @param params
	     */

	  }, {
	    key: "setSignedParameters",
	    value: function setSignedParameters(params) {
	      this.signedParameters = params;
	      return this;
	    }
	    /**
	     * Получаем параметры компонента
	     * @return params
	     */

	  }, {
	    key: "getSignedParameters",
	    value: function getSignedParameters() {
	      return this.signedParameters;
	    }
	    /**
	     * Установка параметра компанента
	     */

	  }, {
	    key: "setParams",
	    value: function setParams() {
	      this.vueComponent.el = '#' + this.params.templateId;
	      var vueData = this.vueComponent.data();
	      var newData = Object.assign({}, vueData, this.params);

	      this.vueComponent.data = function () {
	        return newData;
	      };

	      return this;
	    }
	  }]);
	  return CitrusComponentInit;
	}();


	exports.InitComponent = new CitrusComponentInit();

}((this.BX.Citrus.Vue.Component = this.BX.Citrus.Vue.Component || {}),BX));
//# sourceMappingURL=main.bundle.js.map
