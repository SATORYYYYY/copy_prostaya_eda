this.BX=this.BX||{},this.BX.Citrus=this.BX.Citrus||{},this.BX.Citrus.Vue=this.BX.Citrus.Vue||{},function(t,e){"use strict";var n={watch:{typeAheadPointer:function(){this.maybeAdjustScroll()}},methods:{
/**
       * Adjust the scroll position of the dropdown list
       * if the current pointer is outside of the
       * overflow bounds.
       * @returns {*}
       */
maybeAdjustScroll:function(){var t=this.pixelsToPointerTop(),e=this.pixelsToPointerBottom();return t<=this.viewport().top?this.scrollTo(t):e>=this.viewport().bottom?this.scrollTo(this.viewport().top+this.pointerHeight()):void 0},
/**
       * The distance in pixels from the top of the dropdown
       * list to the top of the current pointer element.
       * @returns {number}
       */
pixelsToPointerTop:function(){var t=0;if(this.$refs.dropdownMenu)for(var e=0;e<this.typeAheadPointer;e++)t+=this.$refs.dropdownMenu.children[e].offsetHeight;return t},
/**
       * The distance in pixels from the top of the dropdown
       * list to the bottom of the current pointer element.
       * @returns {*}
       */
pixelsToPointerBottom:function(){return this.pixelsToPointerTop()+this.pointerHeight()},
/**
       * The offsetHeight of the current pointer element.
       * @returns {number}
       */
pointerHeight:function(){var t=!!this.$refs.dropdownMenu&&this.$refs.dropdownMenu.children[this.typeAheadPointer];return t?t.offsetHeight:0},
/**
       * The currently viewable portion of the dropdownMenu.
       * @returns {{top: (string|*|number), bottom: *}}
       */
viewport:function(){return{top:this.$refs.dropdownMenu?this.$refs.dropdownMenu.scrollTop:0,bottom:this.$refs.dropdownMenu?this.$refs.dropdownMenu.offsetHeight+this.$refs.dropdownMenu.scrollTop:0}},
/**
       * Scroll the dropdownMenu to a given position.
       * @param position
       * @returns {*}
       */
scrollTo:function(t){return this.$refs.dropdownMenu?this.$refs.dropdownMenu.scrollTop=t:null}}},i={data:function(){return{typeAheadPointer:-1}},watch:{filteredOptions:function(){this.typeAheadPointer=0}},methods:{
/**
       * Move the typeAheadPointer visually up the list by
       * subtracting the current index by one.
       * @return {void}
       */
typeAheadUp:function(){this.typeAheadPointer>0&&(this.typeAheadPointer--,this.maybeAdjustScroll&&this.maybeAdjustScroll())},
/**
       * Move the typeAheadPointer visually down the list by
       * adding the current index by one.
       * @return {void}
       */
typeAheadDown:function(){this.typeAheadPointer<this.filteredOptions.length-1&&(this.typeAheadPointer++,this.maybeAdjustScroll&&this.maybeAdjustScroll())},
/**
       * Select the option at the current typeAheadPointer position.
       * Optionally clear the search input on selection.
       * @return {void}
       */
typeAheadSelect:function(){this.filteredOptions[this.typeAheadPointer]?this.select(this.filteredOptions[this.typeAheadPointer]):this.taggable&&this.search.length&&this.select(this.search),this.clearSearchOnSelect&&(this.search="")}}},o={props:{
/**
       * Toggles the adding of a 'loading' class to the main
       * .v-select wrapper. Useful to control UI state when
       * results are being processed through AJAX.
       */
loading:{type:Boolean,default:!1}},data:function(){return{mutableLoading:!1}},watch:{
/**
       * Anytime the search string changes, emit the
       * 'search' event. The event is passed with two
       * parameters: the search string, and a function
       * that accepts a boolean parameter to toggle the
       * loading state.
       *
       * @emits search
       */
search:function(){this.$emit("search",this.search,this.toggleLoading)},
/**
       * Sync the loading prop with the internal
       * mutable loading value.
       * @param val
       */
loading:function(t){this.mutableLoading=t}},methods:{
/**
       * Toggle this.loading. Optionally pass a boolean
       * value. If no value is provided, this.loading
       * will be set to the opposite of it's current value.
       * @param toggle Boolean
       * @returns {*}
       */
toggleLoading:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null;return this.mutableLoading=null==t?!this.mutableLoading:t}}},s={render:function(){var t=this.$createElement,e=this._self._c||t;return e("svg",{attrs:{xmlns:"http://www.w3.org/2000/svg",width:"10",height:"10"}},[e("path",{attrs:{d:"M6.895455 5l2.842897-2.842898c.348864-.348863.348864-.914488 0-1.263636L9.106534.261648c-.348864-.348864-.914489-.348864-1.263636 0L5 3.104545 2.157102.261648c-.348863-.348864-.914488-.348864-1.263636 0L.261648.893466c-.348864.348864-.348864.914489 0 1.263636L3.104545 5 .261648 7.842898c-.348864.348863-.348864.914488 0 1.263636l.631818.631818c.348864.348864.914773.348864 1.263636 0L5 6.895455l2.842898 2.842897c.348863.348864.914772.348864 1.263636 0l.631818-.631818c.348864-.348864.348864-.914489 0-1.263636L6.895455 5z"}})])},staticRenderFns:[],stub:1},r={render:function(){var t=this.$createElement,e=this._self._c||t;return e("svg",{attrs:{xmlns:"http://www.w3.org/2000/svg",width:"14",height:"10"}},[e("path",{attrs:{d:"M9.211364 7.59931l4.48338-4.867229c.407008-.441854.407008-1.158247 0-1.60046l-.73712-.80023c-.407008-.441854-1.066904-.441854-1.474243 0L7 5.198617 2.51662.33139c-.407008-.441853-1.066904-.441853-1.474243 0l-.737121.80023c-.407008.441854-.407008 1.158248 0 1.600461l4.48338 4.867228L7 10l2.211364-2.40069z"}})])},staticRenderFns:[],stub:1};function a(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);e&&(i=i.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),n.push.apply(n,i)}return n}function l(t){return function(t){if(Array.isArray(t))return c(t)}(t)||function(t){if("undefined"!=typeof Symbol&&Symbol.iterator in Object(t))return Array.from(t)}(t)||function(t,e){if(!t)return;if("string"==typeof t)return c(t,e);var n=Object.prototype.toString.call(t).slice(8,-1);"Object"===n&&t.constructor&&(n=t.constructor.name);if("Map"===n||"Set"===n)return Array.from(t);if("Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return c(t,e)}(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function c(t,e){(null==e||e>t.length)&&(e=t.length);for(var n=0,i=new Array(e);n<e;n++)i[n]=t[n];return i}function u(t,e,n){return e in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function h(t){return h="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},h(t)}var p={render:function(){var t=this,e=t.$createElement,n=t._self._c||e;return n("div",{staticClass:"v-select",class:t.stateClasses,attrs:{dir:t.dir}},[n("div",{ref:"toggle",staticClass:"vs__dropdown-toggle",on:{mousedown:function(e){return e.preventDefault(),t.toggleDropdown(e)}}},[n("div",{ref:"selectedOptions",staticClass:"vs__selected-options"},[t._l(t.selectedValue,(function(e){return t._t("selected-option-container",[n("span",{key:t.getOptionKey(e),staticClass:"vs__selected"},[t._t("selected-option",[t._v("\n            "+t._s(t.getOptionLabel(e))+"\n          ")],null,t.normalizeOptionForSlot(e)),t._v(" "),t.multiple?n("button",{staticClass:"vs__deselect",attrs:{disabled:t.disabled,type:"button","aria-label":"Deselect option"},on:{click:function(n){return t.deselect(e)}}},[n(t.childComponents.Deselect,{tag:"component"})],1):n("button",{directives:[{name:"show",rawName:"v-show",value:t.showClearButton,expression:"showClearButton"}],staticClass:"vs__clear",attrs:{disabled:t.disabled,type:"button",title:"Clear selection"},on:{click:t.clearSelection}},[n(t.childComponents.Deselect,{tag:"component"})],1)],2)],{option:t.normalizeOptionForSlot(e),deselect:t.deselect,multiple:t.multiple,disabled:t.disabled})})),t._v(" "),t._t("search",[n("input",t._g(t._b({staticClass:"vs__search"},"input",t.scope.search.attributes,!1),t.scope.search.events))],null,t.scope.search)],2),t._v(" "),n("div",{staticClass:"vs__actions"},[t._t("open-indicator",[t.noDrop?t._e():n(t.childComponents.OpenIndicator,t._b({tag:"component"},"component",t.scope.openIndicator.attributes,!1))],null,t.scope.openIndicator),t._v(" "),t._t("spinner",[n("div",{directives:[{name:"show",rawName:"v-show",value:t.mutableLoading,expression:"mutableLoading"}],staticClass:"loading-circle"})],null,t.scope.spinner)],2)]),t._v(" "),n("transition",{attrs:{name:t.transition}},[t.dropdownOpen?n("ul",{ref:"dropdownMenu",staticClass:"vs__dropdown-menu",attrs:{role:"listbox"},on:{mousedown:t.onMousedown,mouseup:t.onMouseUp}},[t._l(t.filteredOptions,(function(e,i){return n("li",{key:t.getOptionKey(e),staticClass:"vs__dropdown-option",class:{"vs__dropdown-option--selected":t.isOptionSelected(e),"vs__dropdown-option--highlight":i===t.typeAheadPointer},attrs:{role:"option"},on:{mouseover:function(e){t.typeAheadPointer=i},mousedown:function(n){return n.preventDefault(),n.stopPropagation(),t.select(e)}}},[t._t("option",[t._v("\n          "+t._s(t.getOptionLabel(e))+"\n        ")],null,t.normalizeOptionForSlot(e))],2)})),t._v(" "),t.filteredOptions.length?t._e():n("li",{staticClass:"vs__no-options",on:{mousedown:function(t){t.stopPropagation()}}},[t._t("no-options",[t._v("Sorry, no matching options.")])],2)],2):t._e()])],1)},staticRenderFns:[],name:"VueSelect",components:{Deselect:s,OpenIndicator:r},mixins:[n,i,o],props:{
/**
       * Contains the currently selected value. Very similar to a
       * `value` attribute on an <input>. You can listen for changes
       * using 'change' event using v-on
       * @type {Object||String||null}
       */
value:{},
/**
       * An object with any custom components that you'd like to overwrite
       * the default implementation of in your app. The keys in this object
       * will be merged with the defaults.
       * @see https://vue-select.org/guide/components.html
       * @type {Function}
       */
components:{type:Object,default:function(){return{}}},
/**
       * An array of strings or objects to be used as dropdown choices.
       * If you are using an array of objects, vue-select will look for
       * a `label` key (ex. [{label: 'This is Foo', value: 'foo'}]). A
       * custom label key can be set with the `label` prop.
       * @type {Array}
       */
options:{type:Array,default:function(){return[]}},
/**
       * Disable the entire component.
       * @type {Boolean}
       */
disabled:{type:Boolean,default:!1},
/**
       * Can the user clear the selected property.
       * @type {Boolean}
       */
clearable:{type:Boolean,default:!0},
/**
       * Enable/disable filtering the options.
       * @type {Boolean}
       */
searchable:{type:Boolean,default:!0},
/**
       * Equivalent to the `multiple` attribute on a `<select>` input.
       * @type {Boolean}
       */
multiple:{type:Boolean,default:!1},
/**
       * Equivalent to the `placeholder` attribute on an `<input>`.
       * @type {String}
       */
placeholder:{type:String,default:""},
/**
       * Sets a Vue transition property on the `.vs__dropdown-menu`.
       * @type {String}
       */
transition:{type:String,default:"vs__fade"},
/**
       * Enables/disables clearing the search text when an option is selected.
       * @type {Boolean}
       */
clearSearchOnSelect:{type:Boolean,default:!0},
/**
       * Close a dropdown when an option is chosen. Set to false to keep the dropdown
       * open (useful when combined with multi-select, for example)
       * @type {Boolean}
       */
closeOnSelect:{type:Boolean,default:!0},
/**
       * Tells vue-select what key to use when generating option
       * labels when each `option` is an object.
       * @type {String}
       */
label:{type:String,default:"label"},
/**
       * Value of the 'autocomplete' field of the input
       * element.
       * @type {String}
       */
autocomplete:{type:String,default:"off"},
/**
       * When working with objects, the reduce
       * prop allows you to transform a given
       * object to only the information you
       * want passed to a v-model binding
       * or @input event.
       */
reduce:{type:Function,default:function(t){return t}},
/**
       * Callback to generate the label text. If {option}
       * is an object, returns option[this.label] by default.
       *
       * Label text is used for filtering comparison and
       * displaying. If you only need to adjust the
       * display, you should use the `option` and
       * `selected-option` slots.
       *
       * @type {Function}
       * @param  {Object || String} option
       * @return {String}
       */
getOptionLabel:{type:Function,default:function(t){return"object"===h(t)?t.hasOwnProperty(this.label)?t[this.label]:console.warn('[vue-select warn]: Label key "option.'.concat(this.label,'" does not')+" exist in options object ".concat(JSON.stringify(t),".\n")+"https://vue-select.org/api/props.html#getoptionlabel"):t}},
/**
       * Callback to get an option key. If {option}
       * is an object and has an {id}, returns {option.id}
       * by default, otherwise tries to serialize {option}
       * to JSON.
       *
       * The key must be unique for an option.
       *
       * @type {Function}
       * @param  {Object || String} option
       * @return {String}
       */
getOptionKey:{type:Function,default:function(t){if("object"===h(t)&&t.id)return t.id;try{return JSON.stringify(t)}catch(t){return console.warn("[vue-select warn]: Could not stringify option to generate unique key. Please provide'getOptionKey' prop to return a unique key for each option.\nhttps://vue-select.org/api/props.html#getoptionkey")}}},
/**
       * Select the current value if selectOnTab is enabled
       */
onTab:{type:Function,default:function(){this.selectOnTab&&this.typeAheadSelect()}},
/**
       * Enable/disable creating options from searchEl.
       * @type {Boolean}
       */
taggable:{type:Boolean,default:!1},
/**
       * Set the tabindex for the input field.
       * @type {Number}
       */
tabindex:{type:Number,default:null},
/**
       * When true, newly created tags will be added to
       * the options list.
       * @type {Boolean}
       */
pushTags:{type:Boolean,default:!1},
/**
       * When true, existing options will be filtered
       * by the search text. Should not be used in conjunction
       * with taggable.
       * @type {Boolean}
       */
filterable:{type:Boolean,default:!0},
/**
       * Callback to determine if the provided option should
       * match the current search text. Used to determine
       * if the option should be displayed.
       * @type   {Function}
       * @param  {Object || String} option
       * @param  {String} label
       * @param  {String} search
       * @return {Boolean}
       */
filterBy:{type:Function,default:function(t,e,n){return(e||"").toLowerCase().indexOf(n.toLowerCase())>-1}},
/**
       * Callback to filter results when search text
       * is provided. Default implementation loops
       * each option, and returns the result of
       * this.filterBy.
       * @type   {Function}
       * @param  {Array} list of options
       * @param  {String} search text
       * @param  {Object} vSelect instance
       * @return {Boolean}
       */
filter:{type:Function,default:function(t,e){var n=this;return t.filter((function(t){var i=n.getOptionLabel(t);return"number"==typeof i&&(i=i.toString()),n.filterBy(t,i,e)}))}},
/**
       * User defined function for adding Options
       * @type {Function}
       */
createOption:{type:Function,default:function(t){return"object"===h(this.optionList[0])&&(t=u({},this.label,t)),this.$emit("option:created",t),t}},
/**
       * When false, updating the options will not reset the select value
       * @type {Boolean}
       */
resetOnOptionsChange:{type:Boolean,default:!1},
/**
       * Disable the dropdown entirely.
       * @type {Boolean}
       */
noDrop:{type:Boolean,default:!1},
/**
       * Sets the id of the input element.
       * @type {String}
       * @default {null}
       */
inputId:{type:String},
/**
       * Sets RTL support. Accepts 'ltr', 'rtl', 'auto'.
       * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir
       * @type {String}
       * @default 'auto'
       */
dir:{type:String,default:"auto"},
/**
       * When true, hitting the 'tab' key will select the current select value
       * @type {Boolean}
       */
selectOnTab:{type:Boolean,default:!1},
/**
       * Query Selector used to find the search input
       * when the 'search' scoped slot is used.
       *
       * Must be a valid CSS selector string.
       *
       * @see https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector
       * @type {String}
       */
searchInputQuerySelector:{type:String,default:"[type=search]"}},data:function(){return{search:"",open:!1,pushedTags:[],_value:[]}},watch:{
/**
       * Maybe reset the value
       * when options change.
       * Make sure selected option
       * is correct.
       * @return {[type]} [description]
       */
options:function(t){!this.taggable&&this.resetOnOptionsChange&&this.clearSelection(),this.value&&this.isTrackingValues&&this.setInternalValueFromOptions(this.value)},
/**
       * Make sure to update internal
       * value if prop changes outside
       */
value:function(t){this.isTrackingValues&&this.setInternalValueFromOptions(t)},
/**
       * Always reset the value when
       * the multiple prop changes.
       * @param  {Boolean} isMultiple
       * @return {void}
       */
multiple:function(){this.clearSelection()}},created:function(){this.mutableLoading=this.loading,void 0!==this.value&&this.isTrackingValues&&this.setInternalValueFromOptions(this.value),this.$on("option:created",this.maybePushTag)},methods:{
/**
       * Make sure tracked value is
       * one option if possible.
       * @param  {Object|String} value
       * @return {void}
       */
setInternalValueFromOptions:function(t){var e=this;Array.isArray(t)?this.$data._value=t.map((function(t){return e.findOptionFromReducedValue(t)})):this.$data._value=this.findOptionFromReducedValue(t)},
/**
       * Select a given option.
       * @param  {Object|String} option
       * @return {void}
       */
select:function(t){this.isOptionSelected(t)||(this.taggable&&!this.optionExists(t)&&(t=this.createOption(t)),this.multiple&&(t=this.selectedValue.concat(t)),this.updateValue(t)),this.onAfterSelect(t)},
/**
       * De-select a given option.
       * @param  {Object|String} option
       * @return {void}
       */
deselect:function(t){var e=this;this.updateValue(this.selectedValue.filter((function(n){return!e.optionComparator(n,t)})))},
/**
       * Clears the currently selected value(s)
       * @return {void}
       */
clearSelection:function(){this.updateValue(this.multiple?[]:null)},
/**
       * Called from this.select after each selection.
       * @param  {Object|String} option
       * @return {void}
       */
onAfterSelect:function(t){this.closeOnSelect&&(this.open=!this.open,this.searchEl.blur()),this.clearSearchOnSelect&&(this.search="")},
/**
       * Accepts a selected value, updates local
       * state when required, and triggers the
       * input event.
       *
       * @emits input
       * @param value
       */
updateValue:function(t){var e=this;this.isTrackingValues&&(
// Vue select has to manage value
this.$data._value=t),null!==t&&(t=Array.isArray(t)?t.map((function(t){return e.reduce(t)})):this.reduce(t)),this.$emit("input",t)},
/**
       * Toggle the visibility of the dropdown menu.
       * @param  {Event} e
       * @return {void}
       */
toggleDropdown:function(t){var e=t.target,n=[this.$el,this.searchEl,this.$refs.toggle];void 0!==this.$refs.openIndicator&&n.push.apply(n,[this.$refs.openIndicator.$el].concat(l(Array.prototype.slice.call(this.$refs.openIndicator.$el.childNodes)))),(n.indexOf(e)>-1||e.classList.contains("vs__selected"))&&(this.open?this.searchEl.blur():this.disabled||(this.open=!0,this.searchEl.focus()))},
/**
       * Check if the given option is currently selected.
       * @param  {Object|String}  option
       * @return {Boolean}        True when selected | False otherwise
       */
isOptionSelected:function(t){var e=this;return this.selectedValue.some((function(n){return e.optionComparator(n,t)}))},
/**
       * Determine if two option objects are matching.
       *
       * @param value {Object}
       * @param option {Object}
       * @returns {boolean}
       */
optionComparator:function(t,e){if("object"!==h(t)&&"object"!==h(e)){
// Comparing primitives
if(t===e)return!0}else{
// Comparing objects
if(t===this.reduce(e))return!0;if(this.getOptionLabel(t)===this.getOptionLabel(e)||this.getOptionLabel(t)===e)return!0;if(this.reduce(t)===this.reduce(e))return!0}return!1},
/**
       * Finds an option from this.options
       * where a reduced value matches
       * the passed in value.
       *
       * @param value {Object}
       * @returns {*}
       */
findOptionFromReducedValue:function(t){var e=this;return this.options.find((function(n){return JSON.stringify(e.reduce(n))===JSON.stringify(t)}))||t},
/**
       * 'Private' function to close the search options
       * @emits  {search:blur}
       * @returns {void}
       */
closeSearchOptions:function(){this.open=!1,this.$emit("search:blur")},
/**
       * Delete the value on Delete keypress when there is no
       * text in the search input, & there's tags to delete
       * @return {this.value}
       */
maybeDeleteValue:function(){if(!this.searchEl.value.length&&this.selectedValue&&this.clearable){var t=null;this.multiple&&(t=l(this.selectedValue.slice(0,this.selectedValue.length-1))),this.updateValue(t)}},
/**
       * Determine if an option exists
       * within this.optionList array.
       *
       * @param  {Object || String} option
       * @return {boolean}
       */
optionExists:function(t){var e=this;return this.optionList.some((function(n){return"object"===h(n)&&e.getOptionLabel(n)===t||n===t}))},
/**
       * Ensures that options are always
       * passed as objects to scoped slots.
       * @param option
       * @return {*}
       */
normalizeOptionForSlot:function(t){return"object"===h(t)?t:u({},this.label,t)},
/**
       * If push-tags is true, push the
       * given option to `this.pushedTags`.
       *
       * @param  {Object || String} option
       * @return {void}
       */
maybePushTag:function(t){this.pushTags&&this.pushedTags.push(t)},
/**
       * If there is any text in the search input, remove it.
       * Otherwise, blur the search input to close the dropdown.
       * @return {void}
       */
onEscape:function(){this.search.length?this.search="":this.searchEl.blur()},
/**
       * Close the dropdown on blur.
       * @emits  {search:blur}
       * @return {void}
       */
onSearchBlur:function(){if(!this.mousedown||this.searching)return this.clearSearchOnBlur&&(this.search=""),void this.closeSearchOptions();// Fixed bug where no-options message could not be closed
this.mousedown=!1,0!==this.search.length||0!==this.options.length||this.closeSearchOptions()},
/**
       * Open the dropdown on focus.
       * @emits  {search:focus}
       * @return {void}
       */
onSearchFocus:function(){this.open=!0,this.$emit("search:focus")},
/**
       * Event-Handler to help workaround IE11 (probably fixes 10 as well)
       * firing a `blur` event when clicking
       * the dropdown's scrollbar, causing it
       * to collapse abruptly.
       * @see https://github.com/sagalbot/vue-select/issues/106
       * @return {void}
       */
onMousedown:function(){this.mousedown=!0},
/**
       * Event-Handler to help workaround IE11 (probably fixes 10 as well)
       * @see https://github.com/sagalbot/vue-select/issues/106
       * @return {void}
       */
onMouseUp:function(){this.mousedown=!1},
/**
       * Search 'input' KeyBoardEvent handler.
       * @param e {KeyboardEvent}
       * @return {Function}
       */
onSearchKeyDown:function(t){switch(t.keyCode){case 8:
//  delete
return this.maybeDeleteValue();case 9:
//  tab
return this.onTab()}},
/**
       * Search 'input' KeyBoardEvent handler.
       * @param e {KeyboardEvent}
       * @return {Function}
       */
onSearchKeyUp:function(t){switch(t.keyCode){case 27:
//  esc
return this.onEscape();case 38:
//  up.prevent
return t.preventDefault(),this.typeAheadUp();case 40:
//  down.prevent
return t.preventDefault(),this.typeAheadDown();case 13:
//  enter.prevent
return t.preventDefault(),this.typeAheadSelect()}}},computed:{
/**
       * Determine if the component needs to
       * track the state of values internally.
       * @return {boolean}
       */
isTrackingValues:function(){return void 0===this.value||this.$options.propsData.hasOwnProperty("reduce")},
/**
       * The options that are currently selected.
       * @return {Array}
       */
selectedValue:function(){var t=this.value;return this.isTrackingValues&&(
// Vue select has to manage value internally
t=this.$data._value),t?[].concat(t):[]},
/**
       * The options available to be chosen
       * from the dropdown, including any
       * tags that have been pushed.
       *
       * @return {Array}
       */
optionList:function(){return this.options.concat(this.pushedTags)},
/**
       * Find the search input DOM element.
       * @returns {HTMLInputElement}
       */
searchEl:function(){return this.$scopedSlots.search?this.$refs.selectedOptions.querySelector(this.searchInputQuerySelector):this.$refs.search},
/**
       * The object to be bound to the $slots.search scoped slot.
       * @returns {Object}
       */
scope:function(){var t=this;return{search:{attributes:{disabled:this.disabled,placeholder:this.searchPlaceholder,tabindex:this.tabindex,readonly:!this.searchable,id:this.inputId,"aria-expanded":this.dropdownOpen,"aria-label":"Search for option",ref:"search",role:"combobox",type:"search",autocomplete:"off",value:this.search},events:{keydown:this.onSearchKeyDown,keyup:this.onSearchKeyUp,blur:this.onSearchBlur,focus:this.onSearchFocus,input:function(e){return t.search=e.target.value}}},spinner:{loading:this.mutableLoading},openIndicator:{attributes:{ref:"openIndicator",role:"presentation",class:"vs__open-indicator"}}}},
/**
       * Returns an object containing the child components
       * that will be used throughout the component. The
       * `component` prop can be used to overwrite the defaults.
       *
       * @return {Object}
       */
childComponents:function(){return function(t){for(var e=1;e<arguments.length;e++){var n=null!=arguments[e]?arguments[e]:{};e%2?a(Object(n),!0).forEach((function(e){u(t,e,n[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):a(Object(n)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(n,e))}))}return t}({Deselect:s,OpenIndicator:r},this.components)},
/**
       * Holds the current state of the component.
       * @return {Object}
       */
stateClasses:function(){return{"vs--open":this.dropdownOpen,"vs--single":!this.multiple,"vs--searching":this.searching&&!this.noDrop,"vs--searchable":this.searchable&&!this.noDrop,"vs--unsearchable":!this.searchable,"vs--loading":this.mutableLoading,"vs--disabled":this.disabled}},
/**
       * If search text should clear on blur
       * @return {Boolean} True when single and clearSearchOnSelect
       */
clearSearchOnBlur:function(){return this.clearSearchOnSelect&&!this.multiple},
/**
       * Return the current state of the
       * search input
       * @return {Boolean} True if non empty value
       */
searching:function(){return!!this.search},
/**
       * Return the current state of the
       * dropdown menu.
       * @return {Boolean} True if open
       */
dropdownOpen:function(){return!this.noDrop&&(this.open&&!this.mutableLoading)},
/**
       * Return the placeholder string if it's set
       * & there is no value selected.
       * @return {String} Placeholder text
       */
searchPlaceholder:function(){if(this.isValueEmpty&&this.placeholder)return this.placeholder},
/**
       * The currently displayed options, filtered
       * by the search elements value. If tagging
       * true, the search text will be prepended
       * if it doesn't already exist.
       *
       * @return {array}
       */
filteredOptions:function(){var t=[].concat(this.optionList);if(!this.filterable&&!this.taggable)return t;var e=this.search.length?this.filter(t,this.search,this):t;return this.taggable&&this.search.length&&!this.optionExists(this.search)&&e.unshift(this.search),e},
/**
       * Check if there aren't any options selected.
       * @return {Boolean}
       */
isValueEmpty:function(){return 0===this.selectedValue.length},
/**
       * Determines if the clear button should be displayed.
       * @return {Boolean}
       */
showClearButton:function(){return!this.multiple&&this.clearable&&!this.open&&!this.isValueEmpty}}},d={ajax:o,pointer:i,pointerScroll:n};e.Vue.component("VueSelect",p),t.default=p,t.VueSelect=p,t.mixins=d}(this.BX.Citrus.Vue.VueSelect=this.BX.Citrus.Vue.VueSelect||{},BX);
//# sourceMappingURL=main.bundle.js.map
