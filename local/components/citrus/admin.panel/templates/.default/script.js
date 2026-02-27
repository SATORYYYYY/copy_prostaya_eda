BX.ready(() => {
	/*document.addEventListener("DOMContentLoaded", function(){
		var panel = document.querySelector('#bx_panel_wrapper'),
			wrapper = document.querySelector('#bx_panel_wrapper'),
			span = panel.querySelector('span'),
			show = document.querySelector('#bx_show'),
			stopLeaving = false,
			panelTimeout;

		show.addEventListener('click', event => {
			if(!wrapper.classList.contains('vis')){
				clearTimeout(panelTimeout);
				span.toggleAttribute('hidden');
				wrapper.classList.toggle('vis');
				stopLeaving = true;
			}
		});

		panel.addEventListener('mouseenter', e => {
			if(!wrapper.classList.contains('vis')){
				span.toggleAttribute('hidden');
				wrapper.classList.toggle('vis');
			}
			clearTimeout(panelTimeout);
			stopLeaving = false;
		});

		panel.addEventListener('mouseleave', e => {
			if(!stopLeaving){
				panelTimeout = setTimeout(function(){
					span.toggleAttribute('hidden');
					wrapper.classList.toggle('vis');
				}, 1500);
			}
		});

		document.addEventListener('mouseover', function(event) {
			if(event.target.classList.contains('.bx-core-popup-menu')){
				clearTimeout(panelTimeout);
				stopLeaving = false;
			}
		});

		document.addEventListener('mouseout', function(event) {
			if(event.target.classList.contains('.bx-core-popup-menu')){
				panelTimeout = setTimeout(function(){
					span.toggleAttribute('hidden');
					wrapper.classList.toggle('vis');
				}, 1500);
			}
		});
	});*/
});