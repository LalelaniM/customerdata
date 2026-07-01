const API_URL = "";

const form = document.getElementById("customerForm");
const tableBody = document.getElementById("tableBody");

  document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("en-ZA", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });

document.getElementById("submitBtn").addEventListener("click", async () => {

  const data = {
    race: document.getElementById("race").value,
    gender: document.getElementById("gender").value,
    location: document.getElementById("location").value,
    age: document.getElementById("age").value,
    customerType: document.getElementById("customerType").value,
    salesperson: document.getElementById("salesperson").value
  };

  try {

    const response = await fetch(`${API_URL}/submit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    console.log(result);

    if (result.success) {

      const tbody = document.getElementById("tableBody");

      tbody.innerHTML = "";

      const tr = document.createElement("tr");

      result.row.forEach(item => {

        const td = document.createElement("td");

        td.textContent = item;

        tr.appendChild(td);

      });

      tbody.appendChild(tr);

      document.getElementById("successMessage").innerText =
        "Entry saved successfully";

      document.getElementById("race").value = "";
      document.getElementById("gender").value = "";
      document.getElementById("location").value = "";
      document.getElementById("age").value = "";
      document.getElementById("customerType").value = "";
      document.getElementById("salesperson").value = "";

    } else {

      alert(result.error);

    }

  } catch(error) {

    console.error(error);

    alert("Failed to save data");

  }

});

  /*
form.addEventListener("submit", async (e) => {

  e.preventDefault();

  const data = {
    race: document.getElementById("race").value,
    gender: document.getElementById("gender").value,
    location: document.getElementById("location").value,
    age: document.getElementById("age").value,
    customerType: document.getElementById("customerType").value,
    salesperson: document.getElementById("salesperson").value
  };

  try {

    const response = await fetch(`${API_URL}/submit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    console.log(result);

    if (result.success === true) {

      // Clear previous row
      tableBody.innerHTML = "";

      // Create new row
      const tr = document.createElement("tr");

      result.row.forEach(value => {

        const td = document.createElement("td");

        td.innerText = value;

        tr.appendChild(td);

      });

      // Add row into table
      tableBody.appendChild(tr);

      // Reset form
     form.reset();
        
    // Optional success message
  document.getElementById("successMessage").innerText =
    "Entry saved successfully";

      } else {

        alert(result.error || "Failed to save");

      }

    } catch(error) {

      console.error(error);

      alert("Failed to save data");

    }

}); */

/* document.getElementById("downloadBtn").addEventListener("click", () => {

  window.open(`${API_URL}/download`, "_blank");

}); */