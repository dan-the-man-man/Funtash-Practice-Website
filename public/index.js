// Showing active link on the Navbar/Sidebar.
function setActiveLink() {
    var currentPage = window.location.pathname;
    $("a").each(function() {
        var linkPage = $(this).attr("href");
        if (linkPage === currentPage) {
            $(this).addClass("active");
        }
    });
}
setActiveLink();

// Changing values of modal when editing element.
$(".edit-project").click(function(){
    let id = $(this).data("id")
    $("#project-form").attr("action", "/projects/" + id);
    $("#projectName").val( $(this).data("name") )
    $("#projectDescription").val( $(this).data("description") )
    $("#projectStatus").val( $(this).data("status") )
    $("#projectProgress").val( $(this).data("progress") )
})

// Checking if passwords match in /register form.
$("#registerConfirmPassword").on("input", function () {
    const password = $("#registerPassword").val();
    const confirmPassword = $(this).val();

    if (password !== confirmPassword) {
        this.setCustomValidity("Passwords do not match.");
    } else {
        this.setCustomValidity("");
    }
});

