// inter.view — Landing page interactions

document.addEventListener("DOMContentLoaded", function () {

    // Smooth navigation for internal links
        document.querySelectorAll('a[href^="#"]').forEach(function (link) {

                link.addEventListener("click", function (event) {

                            const targetId = this.getAttribute("href");

                                        if (!targetId || targetId === "#") {
                                                        return;
                                                                    }

                                                                                const target = document.querySelector(targetId);

                                                                                            if (target) {
                                                                                                            event.preventDefault();

                                                                                                                            target.scrollIntoView({
                                                                                                                                                behavior: "smooth",
                                                                                                                                                                    block: "start"
                                                                                                                                                                                    });
                                                                                                                                                                                                }

                                                                                                                                                                                                        });

                                                                                                                                                                                                            });

                                                                                                                                                                                                                console.log("inter.view landing page loaded successfully.");

                                                                                                                                                                                                                });