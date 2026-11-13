
$(function () {
    $(".user_menu #HambIcon").click(function () {
        $(".navbar").toggleClass("open"), $("body").toggleClass("menuOpened"), $("#MainNavBar").toggleClass("show");
    }),
    
    $(".menu_overlay").click(function () {
        $("body").removeClass("menu_opened");
    });
        
        
    //div which do not need to close while click on it only close on outside click
	$('.unclosable').click(function(e) {
	    e.stopPropagation();
	});
	
	
	/* header forms */
	
	//change the calue of select box
	$(".changevalue__single .dropdown-menu a").on('click', function(){
      $(this).parents('.changevalue__single').find(".btn").text($(this).text());
      $(this).parents('.changevalue__single').find(".btn").val($(this).text());
   });
   
   //change selected value of dropdown
   $('.changevalue__second').on('change',function(){
	    var thisElement = $(this);
		var currentText = $(this).parents('.changevalue').find('.changevalue__btn').data('default');
		var selectedSecondText = $(this).find(":selected").text();
		var selectedFirstText = $(this).parents('.changevalue').find('.changevalue__first').find(":selected").text();
		var selectedSecondValue = $(this).find(":selected").val();
		var selectedFirstValue = $(this).parents('.changevalue').find('.changevalue__first').find(":selected").val();
		if($(document).width() > 767)
		{		
			if(currentText == 'Beds' || currentText == 'Baths') {
				if(selectedFirstValue == '' || selectedSecondValue == '') {
					$(this).parents('.changevalue').find('.changevalue__btn').html(currentText);
				} else {
					$(this).parents('.changevalue').find('.changevalue__btn').html(selectedFirstValue +"-"+ selectedSecondValue+"  "+ currentText);
				}
			} else {
				if(selectedFirstValue == '' || selectedSecondValue == '') {
					$(this).parents('.changevalue').find('.changevalue__btn').html(currentText);
				} else {
					$(this).parents('.changevalue').find('.changevalue__btn').html(selectedFirstText +" - "+ selectedSecondText);
				}
			}//if(currentText == 'Beds' || currentText == 'Baths') {
		}//if($(document).width() > 767)
		else {
			$('.resp_selected_values').html( $('.resp_selected_values').html() +"<span> "+ selectedFirstValue +" - "+ selectedSecondValue + " " +currentText +"</span> ").fadeIn();
		}
		$(this).parents('.changevalue').dropdown('toggle');		
	});
	
});
