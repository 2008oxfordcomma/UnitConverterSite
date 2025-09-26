function readLengthConversion() {
    let form = document.getElementById("lengthUnitsConversion");
    let fromValue = parseInt(form.inputBoxFromValue.value);
    let fromUnit = form.lengthFromUnit.value;
    let toUnit = form.lengthToUnit.value;

    if (fromUnit == "inch" && toUnit == "inch") {
        document.getElementById("lengthOutput").value = fromValue;
    } else if (fromUnit == "inch" && toUnit == "feet") {
        document.getElementById("lengthOutput").value = fromValue / 12;
    } else if (fromUnit == "inch" && toUnit == "centimeter") {
        document.getElementById("lengthOutput").value = fromValue * 2.54;
    } else if (fromUnit == "inch" && toUnit == "meter") {
        document.getElementById("lengthOutput").value = fromValue / 39.37;
    } 
    if (fromUnit == "feet" && toUnit == "inch") {
        document.getElementById("lengthOutput").value = fromValue * 12;
    } else if (fromUnit == "feet" && toUnit == "feet") {
        document.getElementById("lengthOutput").value = fromValue;
    } else if (fromUnit == "feet" && toUnit == "centimeter") {
        document.getElementById("lengthOutput").value = fromValue * 30.48;
    } else if (fromUnit == "feet" && toUnit == "meter") {
        document.getElementById("lengthOutput").value = fromValue / 3.281;
    } 
    if (fromUnit == "centimeter" && toUnit == "inch") {
        document.getElementById("lengthOutput").value = fromValue / 2.54;
    } else if (fromUnit == "centimeter" && toUnit == "feet") {
        document.getElementById("lengthOutput").value = fromValue / 30.48;
    } else if (fromUnit == "centimeter" && toUnit == "centimeter") {
        document.getElementById("lengthOutput").value = fromValue;
    } else if (fromUnit == "centimeter" && toUnit == "meter") {
        document.getElementById("lengthOutput").value = fromValue / 100;
    } 
    if (fromUnit == "meter" && toUnit == "inch") {
        document.getElementById("lengthOutput").value = fromValue * 39.37;
    } else if (fromUnit == "meter" && toUnit == "feet") {
        document.getElementById("lengthOutput").value = fromValue * 3.281;
    } else if (fromUnit == "meter" && toUnit == "centimeter") {
        document.getElementById("lengthOutput").value = fromValue * 100;
    } else if (fromUnit == "meter" && toUnit == "meter") {
        document.getElementById("lengthOutput").value = fromValue;
    } 
}

function readWeightConversion() {
    let form = document.getElementById("weightUnitsConversion");
    let fromValue = parseInt(form.inputBoxFromValue.value);
    let fromUnit = form.weightFromUnit.value;
    let toUnit = form.weightToUnit.value;

    if (fromUnit == "pound" && toUnit == "pound") {
        document.getElementById("weightOutput").value = fromValue;
    } else if (fromUnit == "pound" && toUnit == "ounce") {
        document.getElementById("weightOutput").value = fromValue * 16;
    } else if (fromUnit == "pound" && toUnit == "kilogram") {
        document.getElementById("weightOutput").value = fromValue / 2.205;
    } else if (fromUnit == "pound" && toUnit == "gram") {
        document.getElementById("weightOutput").value = fromValue * 453.592;
    } 
    if (fromUnit == "ounce" && toUnit == "pound") {
        document.getElementById("weightOutput").value = fromValue / 16;
    } else if (fromUnit == "ounce" && toUnit == "ounce") {
        document.getElementById("weightOutput").value = fromValue;
    } else if (fromUnit == "ounce" && toUnit == "kilogram") {
        document.getElementById("weightOutput").value = fromValue / 35.274;
    } else if (fromUnit == "ounce" && toUnit == "gram") {
        document.getElementById("weightOutput").value = fromValue * 28.3495;
    } 
    if (fromUnit == "kilogram" && toUnit == "pound") {
        document.getElementById("weightOutput").value = fromValue * 2.205;
    } else if (fromUnit == "kilogram" && toUnit == "ounce") {
        document.getElementById("weightOutput").value = fromValue * 35.274;
    } else if (fromUnit == "kilogram" && toUnit == "kilogram") {
        document.getElementById("weightOutput").value = fromValue;
    } else if (fromUnit == "kilogram" && toUnit == "gram") {
        document.getElementById("weightOutput").value = fromValue * 1000;
    } 
    if (fromUnit == "gram" && toUnit == "pound") {
        document.getElementById("weightOutput").value = fromValue * 0.00220462;
    } else if (fromUnit == "gram" && toUnit == "ounce") {
        document.getElementById("weightOutput").value = fromValue * 0.035274;
    } else if (fromUnit == "gram" && toUnit == "kilogram") {
        document.getElementById("weightOutput").value = fromValue * 0.001;
    } else if (fromUnit == "gram" && toUnit == "gram") {
        document.getElementById("weightOutput").value = fromValue;
    } 
}

function readAreaConversion() {
    let form = document.getElementById("areaUnitsConversion");
    let fromValue = parseInt(form.inputBoxFromValue.value);
    let fromUnit = form.areaFromUnit.value;
    let toUnit = form.areaToUnit.value;

    if (fromUnit == "in^2" && toUnit == "in^2") {
        document.getElementById("areaOutput").value = fromValue;
    } else if (fromUnit == "in^2" && toUnit == "ft^2") {
        document.getElementById("areaOutput").value = fromValue / 144;
    } else if (fromUnit == "in^2" && toUnit == "yd^2") {
        document.getElementById("areaOutput").value = fromValue / 1296;
    }
    if (fromUnit == "ft^2" && toUnit == "in^2") {
        document.getElementById("areaOutput").value = fromValue * 144;
    } else if (fromUnit == "ft^2" && toUnit == "ft^2") {
        document.getElementById("areaOutput").value = fromValue;
    } else if (fromUnit == "ft^2" && toUnit == "yd^2") {
        document.getElementById("areaOutput").value = fromValue / 9;
    } 
    if (fromUnit == "yd^2" && toUnit == "in^2") {
        document.getElementById("areaOutput").value = fromValue * 1296;
    } else if (fromUnit == "yd^2" && toUnit == "ft^2") {
        document.getElementById("areaOutput").value = fromValue * 144;
    } else if (fromUnit == "yd^2" && toUnit == "yd^2") {
        document.getElementById("areaOutput").value = fromValue;
    }
}

function readVolumeConversion() {
    let form = document.getElementById("volumeUnitsConversion");
    let fromValue = parseInt(form.inputBoxFromValue.value);
    let fromUnit = form.volumeFromUnit.value;
    let toUnit = form.volumeToUnit.value;

    if (fromUnit == "in^3" && toUnit == "in^3") {
        document.getElementById("volumeOutput").value = fromValue;
    } else if (fromUnit == "in^3" && toUnit == "ft^3") {
        document.getElementById("volumeOutput").value = fromValue / 1728;
    } else if (fromUnit == "in^3" && toUnit == "yd^3") {
        document.getElementById("volumeOutput").value = fromValue / 46656;
    }
    if (fromUnit == "ft^3" && toUnit == "in^3") {
        document.getElementById("volumeOutput").value = fromValue * 1728;
    } else if (fromUnit == "ft^3" && toUnit == "ft^3") {
        document.getElementById("volumeOutput").value = fromValue;
    } else if (fromUnit == "ft^3" && toUnit == "yd^3") {
        document.getElementById("volumeOutput").value = fromValue / 27;
    }
    if (fromUnit == "yd^3" && toUnit == "in^3") {
        document.getElementById("volumeOutput").value = fromValue * 46656;
    } else if (fromUnit == "yd^3" && toUnit == "ft^3") {
        document.getElementById("volumeOutput").value = fromValue * 27;
    } else if (fromUnit == "yd^3" && toUnit == "yd^3") {
        document.getElementById("volumeOutput").value = fromValue;
    }
}

function readTemperatureConversion() {
    let form = document.getElementById("temperatureConversion");
    let fromValue = parseInt(form.inputBoxFromValue.value);
    let fromUnit = form.temperatureFromUnit.value;
    let toUnit = form.temperatureToUnit.value;

    if (fromUnit == "celsius" && toUnit == "celsius") {
        document.getElementById("temperatureOutput").value = fromValue;
    } else if (fromUnit == "celsius" && toUnit == "fahrenheit") {
        document.getElementById("temperatureOutput").value = (fromValue * 9/5) + 32;
    } else if (fromUnit == "celsius" && toUnit == "kelvin") {
        document.getElementById("temperatureOutput").value = fromValue + 273.15;
    }
    if (fromUnit == "fahrenheit" && toUnit == "celsius") {
        document.getElementById("temperatureOutput").value = (fromValue - 32) * 5/9;
    } else if (fromUnit == "fahrenheit" && toUnit == "fahrenheit") {
        document.getElementById("temperatureOutput").value = fromValue;
    } else if (fromUnit == "fahrenheit" && toUnit == "kelvin") {
        document.getElementById("temperatureOutput").value = (fromValue - 32) * 5/9 + 273.15;
    }
    if (fromUnit == "kelvin" && toUnit == "celsius") {
        document.getElementById("temperatureOutput").value = fromValue - 273.15;
    } else if (fromUnit == "kelvin" && toUnit == "fahrenheit") {
        document.getElementById("temperatureOutput").value = (fromValue - 273.15) * 9/5 + 32;
    } else if (fromUnit == "kelvin" && toUnit == "kelvin") {
        document.getElementById("temperatureOutput").value = fromValue;
    }
}