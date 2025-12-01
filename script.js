$(document).ready(function(){

    $("#submitBtn").click(function(){
        let phone = $("input[name='phone']").val();

        if(phone.length < 10){
            alert("Phone number must be at least 10 digits!");
            return false;
        }
    });

});