// desktop keyboard scrolling and the copyright year.
(function () {
    // on desktop only the content pane scrolls, so a scroll key pressed while
    // focus is outside it would do nothing.
    // hand focus to the pane first.
    var pane = document.querySelector(".sheet, .post-pane");
    var scrollKeys = ["PageDown", "PageUp", "Home", "End", "ArrowDown", "ArrowUp", " "];
    document.addEventListener("keydown", function (e) {
        var active = document.activeElement;
        if (!pane || pane.contains(active) || scrollKeys.indexOf(e.key) < 0) return;
        if (getComputedStyle(pane).overflowY !== "auto") return;
        pane.focus({ preventScroll: true });
    });

    var sheet = document.querySelector(".sheet");
    function updateSheetCue() {
        if (!sheet) return;
        var canScroll = getComputedStyle(sheet).overflowY === "auto" &&
            sheet.scrollTop + sheet.clientHeight < sheet.scrollHeight - 4;
        sheet.classList.toggle("has-more", canScroll);
    }
    if (sheet) {
        sheet.addEventListener("scroll", updateSheetCue, { passive: true });
        sheet.addEventListener("toggle", updateSheetCue, true);
        addEventListener("resize", updateSheetCue);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateSheetCue);
        updateSheetCue();
    }

    var year = String(new Date().getFullYear());
    document.querySelectorAll("[data-year]").forEach(function (el) {
        el.textContent = year;
    });
})();
