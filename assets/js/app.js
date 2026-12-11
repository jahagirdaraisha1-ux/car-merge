const carForm = document.getElementById('carForm');
const carNameControl = document.getElementById('carName');
const carBrandControl = document.getElementById('carBrand');
const carPriceControl = document.getElementById('carPrice');
const carYearControl = document.getElementById('carYear');
const carFuelControl = document.getElementById('carFuel');
const carTransmissionControl = document.getElementById('carTransmission');
const carImageControl = document.getElementById('carImage');
const carContainer = document.getElementById('carContainer');
const addCarBtn = document.getElementById('addCarBtn');
const updateCarBtn = document.getElementById('updateCarBtn');

let carArr = [
    {
        carName: 'Phantom',
        carBrand: 'Rolls-Royce',
        carPrice: 85000000,
        carYear: 2025,
        carFuel: 'Petrol',
        carTransmission: 'Automatic',
        carImage: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=900',
        carId: 111
    },
    {
        carName: 'S-Class',
        carBrand: 'Mercedes-Benz',
        carPrice: 17500000,
        carYear: 2025,
        carFuel: 'Petrol',
        carTransmission: 'Automatic',
        carImage: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=900',
        carId: 112
    },
    {
        carName: '911 Carrera',
        carBrand: 'Porsche',
        carPrice: 32000000,
        carYear: 2024,
        carFuel: 'Petrol',
        carTransmission: 'Automatic',
        carImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900',
        carId: 113
    },
    {
        carName: 'Range Rover',
        carBrand: 'Land Rover',
        carPrice: 25000000,
        carYear: 2025,
        carFuel: 'Diesel',
        carTransmission: 'Automatic',
        carImage: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=900',
        carId: 114
    },
    {
        carName: 'M4 Competition',
        carBrand: 'BMW',
        carPrice: 15500000,
        carYear: 2024,
        carFuel: 'Petrol',
        carTransmission: 'Automatic',
        carImage: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900',
        carId: 115
    },
    {
        carName: 'Urus',
        carBrand: 'Lamborghini',
        carPrice: 45000000,
        carYear: 2025,
        carFuel: 'Petrol',
        carTransmission: 'Automatic',
        carImage: 'https://images.unsplash.com/photo-1519245659620-e859806a8d3b?w=900',
        carId: 116
    }
];

if (localStorage.getItem('carArr')) {
    carArr = JSON.parse(localStorage.getItem('carArr'));
}

let editId = null;

function saveData() {
    localStorage.setItem('carArr', JSON.stringify(carArr));
}

// CREATE CAR FUNCTIONALITY

function createCar(arr) {

    let result = '';

    arr.forEach(ele => {

        result += `
            <div class="col-lg-4 col-md-6 mb-4">

                <div class="car-card">

                    <div class="car-image-box">

                        <img
                            src="${ele.carImage}"
                            class="car-image"
                            alt="${ele.carName}"
                            onerror="this.src='https://placehold.co/800x500?text=Car+Image'">

                        <span class="edition-label">
                            Black EDITION
                        </span>

                    </div>

                    <div class="car-details">

                        <p class="car-brand">${ele.carBrand}</p>

                        <h4 class="car-name">${ele.carName}</h4>

                        <div class="car-meta">

                            <span>
                                <i class="fa-regular fa-calendar"></i>
                                ${ele.carYear}
                            </span>

                            <span>
                                <i class="fa-solid fa-gas-pump"></i>
                                ${ele.carFuel}
                            </span>

                            <span>
                                <i class="fa-solid fa-gears"></i>
                                ${ele.carTransmission}
                            </span>

                        </div>

                        <div class="car-bottom">

                            <h5 class="car-price">
                                ₹${Number(ele.carPrice).toLocaleString('en-IN')}
                            </h5>

                            <div class="action-buttons">

                                <button
                                    class="action-btn edit-btn"
                                    data-id="${ele.carId}"
                                    onclick="onEdit(this)">

                                    <i class="fa-solid fa-pen"></i>

                                </button>

                                <button
                                    class="action-btn delete-btn"
                                    data-id="${ele.carId}"
                                    onclick="onRemove(this)">

                                    <i class="fa-solid fa-trash"></i>

                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </div>
        `;
    });

    carContainer.innerHTML = result;
}

createCar(carArr);

// EDIT FUNCTIONALITY
function onEdit(ele) {
    editId = Number(ele.dataset.id);
    let editObj = carArr.find(ele.carId === editId);
    if(!editObj){
        return;
    } 

    carNameControl.value = editObj.carName;
    carBrandControl.value = editObj.carBrand;
    carPriceControl.value = editObj.carPrice;
    carYearControl.value = editObj.carYear;
    carFuelControl.value = editObj.carFuel;
    carTransmissionControl.value = editObj.carTransmission;
    carImageControl.value = editObj.carImage;

    addCarBtn.classList.add('d-none');
    updateCarBtn.classList.remove('d-none');

    document.querySelector('.form-section').scrollIntoView({
        behavior: 'smooth'
    });
}
// REMOVE FUNCTIONALITY

function onRemove(ele) {

    let removeId = +ele.getAttribute('data-id');

    Swal.fire({
        title: 'Are you sure?',
        text: 'This vehicle will be removed from your collection.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#c9a24d',
        cancelButtonColor: '#444',
        confirmButtonText: 'Yes, remove it'
    }).then(result => {

        if (result.isConfirmed) {

            carArr = carArr.filter(car => car.carId !== removeId);

            saveData();

            createCar(carArr);

            Swal.fire({
                title: 'Removed!',
                text: 'Vehicle has been removed.',
                icon: 'success',
                timer: 1500,
                showConfirmButton: false
            });
        }
    });
}

    carNameControl.value = editObj.carName;
    carBrandControl.value = editObj.carBrand;
    carPriceControl.value = editObj.carPrice;
    carYearControl.value = editObj.carYear;
    carFuelControl.value = editObj.carFuel;
    carTransmissionControl.value = editObj.carTransmission;
    carImageControl.value = editObj.carImage;

    addCarBtn.classList.add('d-none');
    updateCarBtn.classList.remove('d-none');

    document.querySelector('.form-section').scrollIntoView({
        behavior: 'smooth'
    });
}
// add function
function onAdd(ele){
    ele.preventDefault()
    let car_Obj={
        carName:carNameControl.value,
        carBrand:carBrandControl.value,
        carPrice:carPriceControl.value,
        carYear:carYearControl.value,
        carFuel:carFuelControl.value,
        carTransmission:carTransmissionControl.value,
        carImage:carImageControl.value,
        carId:crypto.randomUUID()
    }
    console.log(car_Obj)
    carArr.push(car_Obj)
    createCar(carArr)
    carForm.reset()

//update functionality 

function onCarUpdate() {
}
carForm.addEventListener("submit",onAdd)


    let UPDATE_ID = editId;

    let UPDATED_OBJ = {

        carName: carNameControl.value,

        carBrand: carBrandControl.value,

        carPrice: carPriceControl.value,

        carYear: carYearControl.value,

        carFuel: carFuelControl.value,

        carTransmission: carTransmissionControl.value,

        carImage: carImageControl.value,

        carId: UPDATE_ID

    };

    let getIndex = carArr.findIndex(car => {
        return car.carId == UPDATE_ID
    });

    carArr[getIndex] = UPDATED_OBJ;

    saveData();

    createCar(carArr);

    carForm.reset();

    updateCarBtn.classList.add('d-none');

    addCarBtn.classList.remove('d-none');

    

}
updateCarBtn.addEventListener('click',onCarUpdate)
