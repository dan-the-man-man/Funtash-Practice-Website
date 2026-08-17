function setActiveLink() {
    var currentPage = window.location.pathname.split("/").pop();
    $("a").each(function() {
        var linkPage = $(this).attr("href");
        if (linkPage === currentPage) {
            $(this).addClass("active");
        }
    });
}