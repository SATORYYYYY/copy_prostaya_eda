this.BX=this.BX||{},this.BX.Citrus=this.BX.Citrus||{},this.BX.Citrus.Vue=this.BX.Citrus.Vue||{},function(a,b){'use strict';b.Vue.component("CitrusPagination",{template:"\n\t\t<div>\n\t\t\t<div class=\"b-switch\" v-if=\"parameters.showPagination\" :class=\"blockClass\">\n\t\t\t\t<a v-if=\"hasPrev\" class=\"b-btnArrow b-switch__btn b-switch__btn_prev\" :href=\"getPageUrl(null, prevPage)\"\n\t\t\t\t   @click=\"changePage(prevPage, $event)\">\n\t\t\t\t\t<slot name=\"arrow-prev\"><</slot>\n\t\t\t\t</a>\n\t\t\t\t<span v-else class=\"b-btnArrow b-switch__btn b-switch__btn_prev b-btnArrow_disabled\">\n\t\t\t\t\t<slot name=\"arrow-prev\"><</slot>\n\t\t\t\t</span>\n\t\t\t\t<a v-if=\"hasFirst\" class=\"b-switch__item\" :href=\"getPageUrl(null, 1)\" @click=\"changePage(1, $event)\">1</a>\n\t\t\t\t<span v-if=\"hasAfterFirst\" class=\"b-switch__item b-switch__item_dots\">...</span>\n\t\t\t\t<a v-for=\"page in pages\" :class=\"{'b-switch__item_active': currentPage == page}\" class=\"b-switch__item\"\n\t\t\t\t   :href=\"getPageUrl(null, page)\" @click=\"changePage(page, $event)\" v-html=\"page\"></a>\n\t\t\t\t<span v-if=\"hasBeforeLast\" class=\"b-switch__item b-switch__item_dots\">...</span>\n\t\t\t\t<a class=\"b-switch__item\" v-if=\"hasLast\" :href=\"getPageUrl(null, parameters.pagesCount)\"\n\t\t\t\t   @click=\"changePage(parameters.pagesCount, $event)\" v-html=\"parameters.pagesCount\"></a>\n\t\t\t\t<a v-if=\"hasNext\" class=\"b-btnArrow b-switch__btn b-switch__btn_next\"\n\t\t\t\t   @click=\"changePage(nextPage, $event)\"\n\t\t\t\t   :href=\"getPageUrl(null, nextPage)\">\n\t\t\t\t\t<slot name=\"arrow-next\">></slot>\n\t\t\t\t</a>\n\t\t\t\t<span v-else class=\"b-btnArrow b-switch__btn b-switch__btn_next b-btnArrow_disabled\">\n\t\t\t\t\t<slot name=\"arrow-next\">></slot>\n\t\t\t\t</span>\n\t\t\t</div>\n\t\t\t<a v-if=\"!ajaxDisable && parameters.showMoreBtn && currentPage != parameters.pagesCount\"\n\t\t\t   href=\"javascript:void(0)\"\n\t\t\t   class=\"b-btn b-btn_primary b-action__btn\"\n\t\t\t   :class=\"{loading: load.start === true}\"\n\t\t\t   @click=\"showMore()\"\n\t\t\t   v-html=\"localize.CITRUS_VUE_PAGINATION_LOAD_MORE\"\n\t\t\t></a>\n\t\t</div>\n\t",props:{params:Object,load:{type:Object,required:!1,default:function(){return{start:!1,pageNumber:1,isMoreLink:!1}}},blockClass:{type:[String,Boolean,null],required:!1,default:"citrus-pagination"},ajaxDisable:{type:Boolean,default:!1}},data:function(){return{parameters:{},currentPage:this.params.hasOwnProperty("currentPage")?parseInt(this.params.currentPage):1}},created:function(){this.initPagination()},computed:{/**
	     * Показывать кнопку `Вперед`
	     *
	     * @returns {boolean}
	     */hasNext:function(){return!(!0!==this.parameters.showNextPrev||this.currentPage>=this.parameters.pagesCount)},/**
	     * Показывать кнопку `Назад`
	     *
	     * @returns {boolean}
	     */hasPrev:function(){return 1<this.currentPage&&!0===this.parameters.showNextPrev},/**
	     *
	     *
	     * @returns {boolean}
	     */hasFirst:function(){return 1!==this.rangeStart},/**
	     *
	     * @returns {boolean}
	     */hasLast:function(){return this.rangeEnd<this.parameters.pagesCount},/**
	     *
	     * @returns {boolean}
	     */hasAfterFirst:function(){return 2<this.rangeStart},/**
	     *
	     * @returns {boolean}
	     */hasBeforeLast:function(){return this.rangeEnd<this.parameters.pagesCount-1},/**
	     * Языковые фразы
	     *
	     * @returns {ReadonlyArray<any>}
	     */localize:function(){return b.Vue.getFilteredPhrases("CITRUS_VUE_PAGINATION_")},/**
	     * Начало подгрузки
	     *
	     * @returns {number}
	     */rangeStart:function(){var a=this.currentPage-this.parameters.pageRange;return 0<a?a:1},/**
	     * Конец подгрузки
	     *
	     * @returns {*}
	     */rangeEnd:function(){var a=this.currentPage+this.parameters.pageRange;return a<this.parameters.pagesCount?a:this.parameters.pagesCount},/**
	     * Массив страниц
	     *
	     * @returns {Array}
	     */pages:function a(){for(var a=[],b=this.rangeStart;b<=this.rangeEnd;b++)a.push(b);return a},/**
	     * Следующая страница
	     *
	     * @returns {*}
	     */nextPage:function(){return this.currentPage+1},/**
	     * Предыдущая страница
	     *
	     * @returns {number}
	     */prevPage:function(){return this.currentPage-1},/**
	     * Текст `Всего элементов`
	     *
	     * @returns {*}
	     */totalElementsText:function(){var a=this.params.hasOwnProperty("totalElementsText")?this.params.totalElementsText:this.localize.CITRUS_VUE_PAGINATION_DEFAULT_TOTAL_ELEMENTS;return a.replace("#COUNT#",this.parameters.recordCount)}},watch:{params:{handler:function(){this.initPagination()},deep:!0},load:{handler:function(){this.currentPage=parseInt(this.load.pageNumber);({})[this.parameters.pageParam]="page-"+this.currentPage},deep:!0}},methods:{initPagination:function(){var a=document.location.href;/**
	       * showPagination - показывать кнопки переключения страниц
	       * showMoreBtn - показывать кнопку `Показать ещё`
	       * showNextPrev - показывать кнопки `вперед` и `назад`
	       * pagesCount - всего страниц
	       * pageRange - сколько `кругляшков` страниц показывать справа и слева от текущего
	       * recordCount - всего записей
	       * pageParam - $_GET параметр, отвечающий за номер страницы
	       * url - адрес текущей страницы
	       * ajaxUrl-  адрес ajax обработчика
	       *
	       * @type {Object} this.parameters
	       */this.parameters={changeHistory:!!(this.params.hasOwnProperty("changeHistory")&&!0===this.params.changeHistory),showPagination:!!(this.params.hasOwnProperty("showPagination")&&!0===this.params.showPagination),showMoreBtn:!!(this.params.hasOwnProperty("showMoreBtn")&&!0===this.params.showMoreBtn),showNextPrev:!!(this.params.hasOwnProperty("showNextPrev")&&!0===this.params.showNextPrev),pagesCount:this.params.hasOwnProperty("pagesCount")?this.params.pagesCount:1,pageRange:this.params.hasOwnProperty("pageRange")?this.params.pageRange:2,recordCount:this.params.hasOwnProperty("recordCount")?this.params.recordCount:1,pageParam:this.params.hasOwnProperty("pageParam")?this.params.pageParam:"PAGEN_1",url:this.params.hasOwnProperty("url")?this.params.url:a,ajaxUrl:this.params.hasOwnProperty("ajaxUrl")?this.params.ajaxUrl:this.params.hasOwnProperty("url")?this.params.url:a},this.parameters.url=BX.util.remove_url_param(this.parameters.url,this.parameters.pageParam),this.parameters.ajaxUrl=BX.util.remove_url_param(this.parameters.ajaxUrl,this.parameters.pageParam),this.parameters.ajaxUrl=BX.util.add_url_param(this.parameters.ajaxUrl,{is_ajax:"Y"}),this.currentPage=this.params.hasOwnProperty("currentPage")?parseInt(this.params.currentPage):1},/**
	     * Заголовок страницы при изменении номера страницы
	     * TODO: Используется при клонировании компонента!
	     *
	     * @param pageNumber
	     * @returns {null, string}
	     */getPageTitle:function(){return null},/**
	     * Генерация ссылки окна браузера для пагинации
	     *
	     * @param type
	     * @param pageNumber
	     * @returns {*}
	     */getPageUrl:function(a,b){var c={};return"string"==typeof a&&(c[a]="Y"),c[this.parameters.pageParam]="number"==typeof b?b:this.currentPage,BX.util.add_url_param(document.location.href,c)},/**
	     * Подгрузка элементов через кнопку `Показать ещё`
	     */showMore:function(){if(this.ajaxDisable||this.load.start)return!1;var a=this.currentPage+1,b=this.getPageUrl("show_more",a);this.$emit("page-changed",{pageNumber:a,isMoreLink:!0,pageParam:this.parameters.pageParam}),this.parameters.changeHistory&&window.history.pushState({route:b},this.getPageTitle(a),b),BX.onCustomEvent("Citrus.PageNavigation.Changed",[a,!0,this.parameters.pageParam])},/**
	     * Изменение страницы через стандартный переключатель
	     * @param pageNumber
	     */changePage:function(a,b){if(!this.ajaxDisable){b&&b.preventDefault(),a="number"==typeof a?parseInt(a):parseInt(this.currentPage);var c=this.getPageUrl("change_page",a);this.$emit("page-changed",{pageNumber:a,isMoreLink:!1,pageParam:this.parameters.pageParam}),this.parameters.changeHistory&&window.history.pushState({route:c},this.getPageTitle(a),c),BX.onCustomEvent("Citrus.PageNavigation.Changed",[a,!1,this.parameters.pageParam])}}}})}(this.BX.Citrus.Vue.Pagination=this.BX.Citrus.Vue.Pagination||{},BX);
//# sourceMappingURL=main.bundle.js.map
