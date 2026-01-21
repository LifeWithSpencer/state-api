const express = require('express');
const app = express();
const port = 7019;
const States = [
    {
        state: "Abia",
        capital: "Umuahia",
        governor: "Alech Ikpeazu",
        population: "3,727,347",
        motto: "God's own state"
    },

    {
        state: "Lagos",
        capital: "Ikeja",
        governor: "Babajide Sanwo-Olu",
        population: 15000000
    },

    {
        state: "Ogun",
        capital: "Abeokuta",
        governor: "Dapo Abiodun",
        population: 6000000
    },

    {
        state: "Oyo",
        capital: "Ibadan",
        governor: "Seyi Makinde",
        population: 8500000
    },
    {
        state: "Osun",
        capital: "Osogbo",
        governor: "Ademola Adeleke",
        population: 5200000
    },
    {
        state: "Ondo",
        capital: "Akure",
        governor: "Lucky Aiyedatiwa",
        population: 5100000
    },
    {
        state: "Ekiti",
        capital: "Ado-Ekiti",
        governor: "Biodun Oyebanji",
        population: 3400000
    },
    {
        state: "Kwara",
        capital: "Ilorin",
        governor: "AbdulRahman AbdulRazaq",
        population: 3200000
    },
    {
        state: "Kogi",
        capital: "Lokoja",
        governor: "Usman Ododo",
        population: 4700000
    },
    {
        state: "Benue",
        capital: "Makurdi",
        governor: "Hyacinth Alia",
        population: 6200000
    },
    {
        state: "Nasarawa",
        capital: "Lafia",
        governor: "Abdullahi Sule",
        population: 2800000
    },
    {
        state: "Plateau",
        capital: "Jos",
        governor: "Caleb Mutfwang",
        population: 4800000
    },
    {
        state: "Kaduna",
        capital: "Kaduna",
        governor: "Uba Sani",
        population: 8900000
    },
    {
        state: "Kano",
        capital: "Kano",
        governor: "Abba Kabir Yusuf",
        population: 15000000
    },
    {
        state: "Katsina",
        capital: "Katsina",
        governor: "Dikko Radda",
        population: 9400000
    },
    {
        state: "Sokoto",
        capital: "Sokoto",
        governor: "Ahmad Aliyu",
        population: 5600000
    },
    {
        state: "Zamfara",
        capital: "Gusau",
        governor: "Dauda Lawal",
        population: 5300000
    },
    {
        state: "Rivers",
        capital: "Port Harcourt",
        governor: "Siminalayi Fubara",
        population: 7200000
    },
    {
        state: "Delta",
        capital: "Asaba",
        governor: "Sheriff Oborevwori",
        population: 6000000
    },
    {
        state: "Edo",
        capital: "Benin City",
        governor: "Godwin Obaseki",
        population: 4700000
    },
    {
        state: "Akwa Ibom",
        capital: "Uyo",
        governor: "Umo Eno",
        population: 5600000
    }
];



app.get("/", (req, res) => {
    res.send(States)
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});