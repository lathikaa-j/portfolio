const API_BASE_URL = window.API_BASE_URL || "http://localhost:5000";


// LOAD PROJECTS
async function loadProjects() {

    try {

        const response =
            await fetch(`${API_BASE_URL}/projects`);

        const projects =
            await response.json();

        const container =
            document.getElementById("projects-container");

        projects.forEach(project => {

            const card =
                document.createElement("div");

            card.classList.add("project-card");

            card.innerHTML = `
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <a href="${project.github}" target="_blank">
                    View Project
                </a>
            `;

            container.appendChild(card);

        });

    }

    catch (error) {

        console.log(error);

    }
}

loadProjects();


// CONTACT FORM
const form =
    document.getElementById("contact-form");

form.addEventListener("submit",
    async (e) => {

        e.preventDefault();

        const name =
            document.getElementById("name").value;

        const email =
            document.getElementById("email").value;

        const message =
            document.getElementById("message").value;

        try {

            const response =
                await fetch(`${API_BASE_URL}/contact`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({
                            name,
                            email,
                            message
                        })
                    }
                );

            const data =
                await response.json();

            if (data.success) {

                alert(
                    "Message sent successfully!"
                );

                form.reset();
            }

        }

        catch (error) {

            console.log(error);

            alert(
                "Error sending message"
            );
        }

    });