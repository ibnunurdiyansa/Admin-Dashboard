new DataTable("#dataTable");

$(document).ready(function () {
    function toggleHamburgerButton() {
        if ($(window).width() < 992) {
            $("#hamburgerBtn").show();
        } else {
            $("#hamburgerBtn").hide();
            $("#sidebar").removeClass("show");
            $("body").removeClass("sidebar-open");
        }
    }

    toggleHamburgerButton();
    $(window).resize(toggleHamburgerButton);

    $("#hamburgerBtn").click(function () {
        $("#sidebar").toggleClass("show");
        if ($("#sidebar").hasClass("show")) {
            $("body").addClass("sidebar-open");
        } else {
            $("body").removeClass("sidebar-open");
        }
    });

    $("#sidebarOverlay").click(function () {
        $("#sidebar").removeClass("show");
        $("body").removeClass("sidebar-open");
    });

    // Fungsi logout
    window.handleLogout = function () {
        alert("Fungsi logout akan diimplementasikan di sini.");
    };
});