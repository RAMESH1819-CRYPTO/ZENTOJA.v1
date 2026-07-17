/* ==========================================
   ZENTOJA Family Page
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const addBtn = document.getElementById("addMemberBtn");

    // Add Member
    addBtn.addEventListener("click", () => {

        const name = prompt("Enter Member Name:");

        if (!name) return;

        const relation = prompt("Relationship:");

        if (!relation) return;

        addMember(name, relation);

    });

    // Edit Button

    document.addEventListener("click", function(e){

        if(e.target.classList.contains("primary-action")){

            const card = e.target.closest(".card");

            const h3 = card.querySelector("h3");

            const p = card.querySelector("p");

            const newName = prompt("Edit Name",h3.innerText);

            if(newName===null) return;

            const newRelation = prompt("Edit Relationship",p.innerText);

            if(newRelation===null) return;

            h3.innerText = newName;
            p.innerText = newRelation;

        }

    });

    // Remove Button

    document.addEventListener("click",function(e){

        if(e.target.classList.contains("danger-action")){

            const confirmDelete = confirm("Remove this family member?");

            if(confirmDelete){

                e.target.closest(".card").remove();

            }

        }

    });

});

/* ========================= */

function addMember(name,relation){

    const container = document.querySelector(".stats");

    const card = document.createElement("div");

    card.className="card";

    card.innerHTML=`

        <i class="fa-solid fa-user"></i>

        <h3>${name}</h3>

        <p>${relation}</p>

        <br>

        <button class="primary-action">

            Edit

        </button>

        <button class="danger-action">

            Remove

        </button>

    `;

    container.appendChild(card);

}