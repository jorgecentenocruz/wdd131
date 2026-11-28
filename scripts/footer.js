document.addEventListener("DOMContentLoaded", () => {

    const modified =
        document.querySelector("#lastModified");

    if (modified) {

        modified.textContent =
            `Last Modified: ${document.lastModified}`;

    }

});