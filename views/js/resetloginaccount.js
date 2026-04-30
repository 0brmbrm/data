
$(function(){

    $("#btn-val").click(function(){
        let requiredFields = [
            { id: "#currentusername", label: "Current Username" },
            { id: "#currentpassword", label: "Current Password" },
        ];

        let emptyFields = [];
            requiredFields.forEach(function (field) {
                let value = $(field.id).val();

                if (!value || value.trim() === '') {
                    emptyFields.push(field.label);
                }
            });

            if (emptyFields.length > 0) {
                Swal.fire({
                    title: 'Temporary user name and password must not be empty!',
                    icon: 'warning',
                    html: '<div style="text-align:left;margin-left:20px;">',
                    confirmButtonText: 'OK',
                    customClass: {
                        confirmButton: 'btn btn-warning'
                    },
                    buttonsStyling: false
                });
                return;
            }else{
                

                $.ajax({
                    url: "ajax/userrights_search.ajax.php",
                    method: "POST",
                    data: data,
                    cache: false,
                    contentType: false,
                    processData: false,
                    dataType: "json",
                    success: function (answer) {
                        let username = answer["username"];
                        let password = answer["upassword"]; 
                        alert (password);
                    }
                });

                let oldusername = username;
                let oldpassword = password;
                let currentUsername = $("#currentusername").val();
                let currentPassword = $("#currentpassword").val();

                if (currentUsername != oldusername || currentPassword != oldpassword) {
                    Swal.fire({
                        title: 'Invalid Credentials!',
                        icon: 'error',
                        html: '<div style="text-align:left;margin-left:20px;">' +
                            '<p>The provided username or password is incorrect.</p>' +
                            '</div>',
                        confirmButtonText: 'OK',
                        customClass: {
                            confirmButton: 'btn btn-danger'
                        },
                        buttonsStyling: false
                    });
                }
            }

        
                
        
        
        
        
    });
        

});