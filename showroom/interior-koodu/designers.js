document.getElementById("profiles").innerHTML = DESIGNERS.map(d => {
  const mine = PROJECTS.filter(p => p.by === d.id).slice(0, 3);
  return `<article class="profile" id="${d.id}"><img class="face" src="images/${d.img}.jpg" alt="${d.name}" loading="lazy"><div><h2>${d.name}</h2><p class="role">${d.role}</p><p>${d.about}</p><p><b>Mostly works on:</b> ${d.works}</p><div class="thumbs">${mine.map(p => `<a href="project.html?id=${p.id}"><img src="images/${p.img}.jpg" alt="${p.title}" loading="lazy"></a>`).join("")}</div><p class="actions"><a class="btn" href="visit.html?d=${d.id}">Book with ${d.name.split(" ")[0]}</a></p></div></article>`;
}).join("");
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
