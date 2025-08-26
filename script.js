// Adicionar projetos dinamicamente
document.getElementById("addProject").addEventListener("click", () => {
    const container = document.getElementById("projectsContainer");
    const projectDiv = document.createElement("div");
    projectDiv.classList.add("project-item");
    projectDiv.innerHTML = `
        <input type="text" class="project-title" placeholder="Título do projeto">
        <input type="url" class="project-link" placeholder="URL do projeto">
    `;
    container.appendChild(projectDiv);
});

// Gerar portfólio
document.getElementById("portfolioForm").addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const bio = document.getElementById("bio").value;

    // Foto de perfil
    let photoURL = "";
    const photoInput = document.getElementById("photo").files[0];
    if (photoInput) {
        photoURL = await getBase64(photoInput);
    }

    // Projetos
    const projectTitles = document.querySelectorAll(".project-title");
    const projectLinks = document.querySelectorAll(".project-link");
    let projects = [];
    projectTitles.forEach((title, index) => {
        if (title.value.trim()) {
            projects.push({
                title: title.value.trim(),
                link: projectLinks[index].value.trim() || "#"
            });
        }
    });

    // Montar HTML do portfólio
    let portfolioHTML = `
        ${photoURL ? `<img src="${photoURL}" class="profile-pic">` : ""}
        <h2>${name}</h2>
        <p>${bio}</p>
    `;

    if (projects.length > 0) {
        portfolioHTML += `<h3>Meus Projetos</h3>`;
        projects.forEach(proj => {
            portfolioHTML += `
                <div class="project-card">
                    <a href="${proj.link}" target="_blank">${proj.title}</a>
                </div>
            `;
        });
    }

    document.getElementById("portfolioOutput").innerHTML = portfolioHTML;
    document.getElementById("actions").style.display = "block";
});

// Converter imagem para Base64
function getBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
    });
}

// Baixar HTML gerado
document.getElementById("downloadHTML").addEventListener("click", () => {
    const content = document.getElementById("portfolioOutput").innerHTML;
    const blob = new Blob([`
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>Meu Portfólio</title>
<style>${document.querySelector("style")?.innerText || ""}</style>
</head>
<body>${content}</body>
</html>`], { type: "text/html" });

    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "meu-portfolio.html";
    a.click();
});

// Baixar como PDF
document.getElementById("downloadPDF").addEventListener("click", () => {
    const element = document.getElementById("portfolioOutput");
    const opt = {
        margin: 1,
        filename: "meu-portfolio.pdf",
        html2canvas: { scale: 2 },
        jsPDF: { unit: "in", format: "a4", orientation: "portrait" }
    };
    html2pdf().set(opt).from(element).save();
});

// Modo Escuro
document.getElementById("toggleTheme").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    document.getElementById("toggleTheme").textContent =
        document.body.classList.contains("dark") ? "☀️ Modo Claro" : "🌙 Modo Escuro";
});
