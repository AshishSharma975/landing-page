$(document).ready(function () {

    // Wrap every letter in <span>
    $(".title h1, .title h3").each(function () {
        let text = $(this).text().trim();
        let newHtml = "";
        [...text].forEach(char => {
            newHtml += `<span>${char}</span>`;
        });
        $(this).html(newHtml);
    });

    var tl = gsap.timeline();

    tl.from(".title h1 span", {
        x: "random(-500, 500)",
        y: "random(-500, 500)",
        duration: 2,
        opacity: 0,
        ease: "power3.out",
        stagger: 0.03
    })

    .from(".title h3 span", {
        x: "random(-200, 200)",
        y: "random(-200, 200)",
        duration: 2,
        opacity: 0,
        ease: "power3.out",
        stagger: 0.02
    })

    .from(".img_group .img", {
        x: "random(-1000, 1000)",
        y: "random(-1000, 1000)",
        rotate: "random(-120, 120)",
        duration: 2.5,
        opacity: 0,
        ease: "power2.out",
        stagger: 0.2
    })

    .from("header", {
        y: -80,
        duration: 1.2,
        opacity: 0
    });
});
