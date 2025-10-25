class dataCenter {
  cars = [
    { Brand: "Kia", Model: "Seltos", year: "2020", Engine_type: "Petrol" },
    { Brand: "Honda", Model: "City", year: "2024", Engine_type: "Diesel" },
    {
      Brand: "Maruti-Suzuki",
      Model: "Swift",
      year: "2021",
      Engine_type: "Petrol",
    },
  ];

  saveData() {
    localStorage.setItem("database", JSON.stringify(this.data));
  }

  getData() {
    this.data = JSON.parse(localStorage.getItem("database")) || this.cars;
  }

  display() {
    let info = document.getElementById("info");
    let information = document.getElementById("information");

    if (info) info.innerHTML = "";
    if (information) information.innerHTML = "";

    this.data.forEach((item, index) => {
      if (info) {
        info.innerHTML += `<tr>
                    <td class="border p-3">${index + 1}</td>
                    <td class="border p-3">${item.Brand}</td>
                    <td class="border p-3">${item.Model}</td>
                    <td class="border p-3">${item.year}</td>
                    <td class="border p-3">${item.Engine_type}</td>
                </tr>`;
      }
      if (information) {
        information.innerHTML += `<tr>
                    <td class="border p-3">${index + 1}</td>
                    <td class="border p-3">${item.Brand}</td>
                    <td class="border p-3">${item.Model}</td>
                    <td class="border p-3">${item.year}</td>
                    <td class="border p-3">${item.Engine_type}</td>
                    <td class=" p-3">
                        <button type="button"
                            class="w-20 h-9 ms-8 bg-red-800 text-white py-2 rounded hover:bg-red-700 transition duration-200"
                            onclick="obj.delete(${index})">
                            Delete
                        </button>
                    </td>
                </tr>`;
      }
    });
  }

  add() {
    let brand = document.getElementById("brand").value;
    let model = document.getElementById("model").value;
    let year = document.getElementById("year").value;
    let engine_type = document.getElementById("engine-type").value;

    if (brand && model && year && engine_type) {
      this.data.push({
        Brand: brand,
        Model: model,
        year: year,
        Engine_type: engine_type,
      });
      this.saveData();
      alert(`${brand} ${model} added successfully!`);
      this.display();
    } else {
      alert("Please fill all fields!");
    }
  }

  update() {
    let slno = document.getElementById("sl_update").value;
    let brand = document.getElementById("brand_update").value;
    let model = document.getElementById("model_update").value;
    let year = document.getElementById("year_update").value;
    let engine_type = document.getElementById("engine-type_update").value;

    let index = parseInt(slno) - 1;

    if (index >= 0 && index < this.data.length) {
      if (brand) this.data[index].Brand = brand;
      if (model) this.data[index].Model = model;
      if (year) this.data[index].year = year;
      if (engine_type) this.data[index].Engine_type = engine_type;
      this.saveData();
      alert("updated successfully!");
      this.display();
    } else {
      alert("Invalid SL.NO!");
    }
  }

  delete(index) {
    if (
      confirm(
        `Are you sure you want to delete ${this.data[index].Brand} ${this.data[index].Model}?`
      )
    ) {
      this.data.splice(index, 1);
      this.saveData();
      alert("Deleted successfully!");
      this.display();
    }
  }
}

const obj = new dataCenter();

obj.getData();
obj.display();
